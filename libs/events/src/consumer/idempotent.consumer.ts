import { Channel, ConsumeMessage } from 'amqplib';
import { PrismaClient } from '@prisma/client';
import { CloudEvent } from '../types.js';
import { logger } from '@wendii/logger';

/**
 * Consommateur idempotent : garantit qu'un événement n'est traité qu'une fois,
 * même en cas de doublon ou de redélivrance RabbitMQ.
 */
export class IdempotentConsumer {
  constructor(
    private readonly prisma: PrismaClient,
    private readonly channel: Channel,
    private readonly consumerName: string
  ) {}

  /**
   * S'abonne à une queue et traite chaque message de manière idempotente.
   */
  async subscribe<T>(
    queueName: string,
    handler: (event: CloudEvent<T>) => Promise<void>
  ): Promise<void> {
    await this.channel.consume(queueName, async (msg: ConsumeMessage | null) => {
      if (!msg) return;

      let event: CloudEvent<T>;
      try {
        event = JSON.parse(msg.content.toString());
      } catch (err) {
        logger.error({ err }, 'Invalid JSON in message, rejecting');
        this.channel.nack(msg, false, false);
        return;
      }

      try {
        const alreadyProcessed = await this.prisma.processedEvent.findUnique({
          where: {
            eventId_consumerName: {
              eventId: event.id,
              consumerName: this.consumerName,
            },
          },
        });

        if (alreadyProcessed) {
          logger.debug(
            { eventId: event.id, consumer: this.consumerName },
            'Duplicate event, ack without processing'
          );
          this.channel.ack(msg);
          return;
        }

        await this.prisma.$transaction(async (tx) => {
          await handler(event);
          await tx.processedEvent.create({
            data: {
              eventId: event.id,
              consumerName: this.consumerName,
              processedAt: new Date(),
            },
          });
        });

        this.channel.ack(msg);
        logger.debug(
          { eventId: event.id, type: event.type, consumer: this.consumerName },
          'Event processed'
        );
      } catch (err) {
        logger.error(
          { eventId: event.id, err, consumer: this.consumerName },
          'Event processing failed'
        );
        // Requeue une fois, puis DLQ
        const redelivered = msg.fields.redelivered;
        this.channel.nack(msg, false, !redelivered);
      }
    });

    logger.info({ queueName, consumer: this.consumerName }, 'Consumer subscribed');
  }
}