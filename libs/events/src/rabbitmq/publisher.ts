import { Channel } from 'amqplib';
import { CloudEvent } from '../types.js';
import { logger } from '@wendii/logger';

export class RabbitPublisher {
  constructor(
    private readonly channel: Channel,
    private readonly exchange: string
  ) {}

  /**
   * Publie un CloudEvent sur l'exchange principal.
   * Le routing key est le type d'événement.
   */
  async publish<T>(event: CloudEvent<T>): Promise<void> {
    const routingKey = event.type;
    const payload = Buffer.from(JSON.stringify(event));

    const published = this.channel.publish(
      this.exchange,
      routingKey,
      payload,
      {
        persistent: true,
        contentType: 'application/json',
        messageId: event.id,
        correlationId: event.subject,
        timestamp: Date.now(),
        headers: {
          'x-event-type': event.type,
          'x-schema-version': event.extensions?.schemaVersion ?? 1,
          'x-source': event.source,
        },
      }
    );

    if (!published) {
      logger.warn({ eventId: event.id }, 'RabbitMQ publish backpressure');
      await new Promise<void>((resolve) => this.channel.once('drain', resolve));
    }

    logger.debug(
      { eventId: event.id, type: event.type },
      'Event published'
    );
  }
}