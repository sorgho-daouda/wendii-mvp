// apps/s02-leader-registry/src/infra/consumer.ts
import amqp from 'amqplib';
import type { ChannelModel, Channel, ConsumeMessage } from 'amqplib';
import { logger } from '../app.js';
import { loadConfig } from '../config.js';
import type { EventEnvelope } from '../consumers/base.js';

const config = loadConfig();

const QUEUE = 's02-leader-registry';

const BINDINGS = [
  'dossier.submitted',
  'dossier.modified',
  'routing.decided',
  'quotation.timeout',
  'policy.issued',
  'leader.conserved',
  'parameter.version.published',
] as const;

export type ConsumerHandler = (envelope: EventEnvelope) => Promise<void>;

const handlers = new Map<string, ConsumerHandler>();

/**
 * Enregistrement typé : le cast `as ConsumerHandler` est sûr car le dispatch
 * vérifie `envelope.type` avant d'appeler le handler.
 */
export function registerHandler<T>(
  eventType: string,
  handler: (envelope: EventEnvelope<T>) => Promise<void>,
): void {
  if (handlers.has(eventType)) {
    throw new Error(`Handler déjà enregistré pour ${eventType}`);
  }
  handlers.set(eventType, handler as ConsumerHandler);
}

let connection: ChannelModel | undefined;
let channel: Channel | undefined;

export async function startConsumer(): Promise<void> {
  connection = await amqp.connect(config.AMQP_URL);
  channel = await connection.createChannel();

  await channel.assertExchange(config.AMQP_EXCHANGE, 'topic', { durable: true });
  await channel.assertQueue(QUEUE, { durable: true });

  for (const binding of BINDINGS) {
    await channel.bindQueue(QUEUE, config.AMQP_EXCHANGE, binding);
  }

  await channel.prefetch(10);

  await channel.consume(QUEUE, async (msg: ConsumeMessage | null) => {
    if (!msg || !channel) return;

    let envelope: EventEnvelope;
    try {
      envelope = JSON.parse(msg.content.toString()) as EventEnvelope;
    } catch (err) {
      logger.error({ err, queue: QUEUE }, 'Message non JSON — rejeté sans requeue');
      channel.nack(msg, false, false);
      return;
    }

    const handler = handlers.get(envelope.type);
    if (!handler) {
      logger.warn(
        { eventType: envelope.type, eventId: envelope.id },
        'Aucun handler — message acquitté',
      );
      channel.ack(msg);
      return;
    }

    try {
      await handler(envelope);
      channel.ack(msg);
    } catch (err) {
      logger.error(
        { err, eventType: envelope.type, eventId: envelope.id },
        'Échec traitement — rejet sans requeue (inspecter via DLQ)',
      );
      channel.nack(msg, false, false);
    }
  });

  logger.info({ queue: QUEUE, bindings: BINDINGS.length }, 'Consommateur démarré');
}

export async function stopConsumer(): Promise<void> {
  if (channel) await channel.close();
  if (connection) await connection.close();
  channel = undefined;
  connection = undefined;
}