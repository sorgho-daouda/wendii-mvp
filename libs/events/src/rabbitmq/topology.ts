import { Channel } from 'amqplib';
import { RabbitConfig } from './connection.js';

/**
 * Déclare la topologie RabbitMQ du hub :
 * - Exchange principal (topic) : wendii.events
 * - Dead-letter exchange : wendii.dlx
 * - Queues par service consommateur (durables)
 */
export async function declareTopology(
  channel: Channel,
  config: RabbitConfig
): Promise<void> {
  // Exchange principal (topic, durable)
  await channel.assertExchange(config.exchange, 'topic', {
    durable: true,
  });

  // Dead-letter exchange
  await channel.assertExchange(config.dlx, 'topic', {
    durable: true,
  });

  // Queue de dead-letter globale
  await channel.assertQueue('wendii.dlq', { durable: true });
  await channel.bindQueue('wendii.dlq', config.dlx, '#');
}

/**
 * Déclare une queue durable pour un service avec binding sur les types d'événements.
 * @param channel canal RabbitMQ
 * @param config configuration (exchange, dlx)
 * @param serviceName nom du service consommateur (ex: "s07-quotation")
 * @param eventTypes liste des types d'événements à consommer
 */
export async function declareConsumerQueue(
  channel: Channel,
  config: RabbitConfig,
  serviceName: string,
  eventTypes: string[]
): Promise<string> {
  const queueName = `wendii.${serviceName}`;

  await channel.assertQueue(queueName, {
    durable: true,
    arguments: {
      'x-dead-letter-exchange': config.dlx,
      'x-dead-letter-routing-key': `${serviceName}.failed`,
      'x-max-retries': 5,
    },
  });

  for (const eventType of eventTypes) {
    await channel.bindQueue(queueName, config.exchange, eventType);
  }

  return queueName;
}