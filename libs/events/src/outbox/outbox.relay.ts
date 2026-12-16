import { PrismaClient } from '@prisma/client';
import { OutboxRepository } from './outbox.repository.js';
import { RabbitPublisher } from '../rabbitmq/publisher.js';
import { logger } from '@wendii/logger';

/**
 * Relais d'outbox : lit périodiquement les événements non publiés
 * et les envoie sur RabbitMQ.
 *
 * Pattern recommandé : tourner dans un worker séparé ou dans un setInterval
 * du service (avec verrou Redis pour éviter les doublons en multi-instance).
 */
export class OutboxRelay {
  private readonly outbox: OutboxRepository;
  private timer: NodeJS.Timeout | null = null;
  private running = false;

  constructor(
    prisma: PrismaClient,
    private readonly publisher: RabbitPublisher,
    private readonly intervalMs = 2000,
    private readonly batchSize = 100
  ) {
    this.outbox = new OutboxRepository(prisma);
  }

  start(): void {
    if (this.timer) return;
    this.timer = setInterval(() => void this.tick(), this.intervalMs);
    logger.info({ intervalMs: this.intervalMs }, 'Outbox relay started');
  }

  stop(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    logger.info('Outbox relay stopped');
  }

  private async tick(): Promise<void> {
    if (this.running) return;
    this.running = true;
    try {
      const pending = await this.outbox.fetchPending(this.batchSize);
      for (const entry of pending) {
        try {
          const event = JSON.parse(entry.payload);
          await this.publisher.publish(event);
          await this.outbox.markPublished(entry.id);
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          await this.outbox.markFailed(entry.id, message);
          logger.error(
            { eventId: entry.id, err },
            'Failed to publish outbox event'
          );
        }
      }
    } catch (err) {
      logger.error({ err }, 'Outbox relay tick failed');
    } finally {
      this.running = false;
    }
  }
}