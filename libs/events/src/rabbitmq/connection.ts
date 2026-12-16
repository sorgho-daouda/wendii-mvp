import amqp, { Connection, Channel } from 'amqplib';
import { logger } from '@wendii/logger';

let connection: Connection | null = null;
let channel: Channel | null = null;

export interface RabbitConfig {
  url: string;
  exchange: string;
  dlx: string;
  heartbeat?: number;
  reconnectDelayMs?: number;
}

const DEFAULT_CONFIG: Partial<RabbitConfig> = {
  heartbeat: 30,
  reconnectDelayMs: 5000,
};

export async function getRabbitConnection(
  config: RabbitConfig
): Promise<{ connection: Connection; channel: Channel }> {
  const cfg = { ...DEFAULT_CONFIG, ...config };

  if (connection && channel) {
    return { connection, channel };
  }

  connection = await amqp.connect(cfg.url, {
    heartbeat: cfg.heartbeat,
  });

  connection.on('error', (err) => {
    logger.error({ err }, 'RabbitMQ connection error');
    connection = null;
    channel = null;
  });

  connection.on('close', () => {
    logger.warn('RabbitMQ connection closed');
    connection = null;
    channel = null;
  });

  channel = await connection.createChannel();
  await channel.prefetch(10);

  logger.info({ url: cfg.url }, 'RabbitMQ connected');
  return { connection, channel };
}

export async function closeRabbitConnection(): Promise<void> {
  if (channel) await channel.close().catch(() => undefined);
  if (connection) await connection.close().catch(() => undefined);
  channel = null;
  connection = null;
}