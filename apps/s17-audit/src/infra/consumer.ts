// apps/s17-audit/src/infra/consumer.ts
import amqp from 'amqplib';
import type { ChannelModel, Channel, ConsumeMessage } from 'amqplib';
import { logger } from '../app.js';
import { loadConfig } from '../config.js';
import type { EventEnvelope } from '../consumers/base.js';

const config = loadConfig();
const QUEUE = 's17-audit';

export type ConsumerHandler = (envelope: EventEnvelope) => Promise<void>;

const handlers = new Map<string, ConsumerHandler>();
let catchAll: ConsumerHandler | undefined;

export function registerHandler<T>(
  eventType: string,
  handler: (envelope: EventEnvelope<T>) => Promise<void>,
): void {
  if (eventType === '#') {
    if (catchAll) throw new Error('Handler catch-all déjà enregistré');
    catchAll = handler as ConsumerHandler;
    return;
  }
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

  const ch = channel;
  await ch.assertExchange(config.AMQP_EXCHANGE, 'topic', { durable: true });
  await ch.assertQueue(QUEUE, { durable: true });

  // Wildcard `#` : S17 est le sink de TOUS les événements métier
  await ch.bindQueue(QUEUE, config.AMQP_EXCHANGE, '#');

  await ch.prefetch(20);

  await ch.consume(QUEUE, async (msg: ConsumeMessage | null) => {
    if (!msg) return;

    let envelope: EventEnvelope;
    try {
      envelope = JSON.parse(msg.content.toString()) as EventEnvelope;
    } catch (err) {
      logger.error({ err, queue: QUEUE }, 'Message non JSON — rejeté sans requeue');
      ch.nack(msg, false, false);
      return;
    }

    // Dispatch : handler exact, sinon catch-all (`#`)
    const handler = handlers.get(envelope.type) ?? catchAll;
    if (!handler) {
      logger.debug(
        { eventType: envelope.type, eventId: envelope.id },
        'Aucun handler — événement acquitté',
      );
      ch.ack(msg);
      return;
    }

    try {
      await handler(envelope);
      ch.ack(msg);
    } catch (err) {
      logger.error(
        { err, eventType: envelope.type, eventId: envelope.id },
        'Échec traitement audit — rejet sans requeue',
      );
      ch.nack(msg, false, false);
    }
  });

  logger.info(
    { queue: QUEUE, exchange: config.AMQP_EXCHANGE, binding: '#' },
    'Consommateur audit démarré',
  );
}

export async function stopConsumer(): Promise<void> {
  if (channel) await channel.close();
  if (connection) await connection.close();
  channel = undefined;
  connection = undefined;
}