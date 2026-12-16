// apps/s01-partner-referential/src/infra/eventBus.ts
import amqp from 'amqplib';
import { prisma } from './prisma.js';
import { loadConfig } from '../config.js';
import { logger } from '../app.js';
const config = loadConfig();
const RELAY_INTERVAL_MS = 2_000;
let connection;
let channel;
async function connect() {
    if (channel)
        return channel;
    const conn = await amqp.connect(config.AMQP_URL);
    connection = conn;
    const ch = await conn.createChannel();
    channel = ch;
    await ch.assertExchange(config.AMQP_EXCHANGE, 'topic', { durable: true });
    conn.on('close', () => {
        channel = undefined;
        connection = undefined;
    });
    return ch;
}
export async function relayOutbox() {
    const ch = await connect();
    const pending = await prisma.outboxEntry.findMany({
        where: { publishedAt: null },
        orderBy: { createdAt: 'asc' },
        take: 100,
    });
    for (const entry of pending) {
        try {
            ch.publish(config.AMQP_EXCHANGE, entry.eventType, Buffer.from(entry.payload), {
                persistent: true,
                contentType: 'application/cloudevents+json',
                messageId: entry.id,
            });
            await prisma.outboxEntry.update({
                where: { id: entry.id },
                data: { publishedAt: new Date() },
            });
        }
        catch (err) {
            logger.error({ err, outboxId: entry.id }, 'Échec publication outbox');
            break;
        }
    }
}
export function startOutboxRelay() {
    return setInterval(() => {
        relayOutbox().catch((err) => logger.error({ err }, 'Relais outbox'));
    }, RELAY_INTERVAL_MS);
}
export async function closeEventBus() {
    if (channel)
        await channel.close();
    if (connection)
        await connection.close();
    channel = undefined;
    connection = undefined;
}
//# sourceMappingURL=eventBus.js.map