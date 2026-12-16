import { randomUUID } from 'node:crypto';
import type { PrismaTx } from './prisma.js';

export interface DomainEvent {
  type: string;
  subject: string;
  data: Record<string, unknown>;
}

export async function appendOutbox(tx: PrismaTx, event: DomainEvent): Promise<void> {
  await tx.outboxEntry.create({
    data: {
      id: randomUUID(),
      eventType: event.type,
      subject: event.subject,
      payload: JSON.stringify({
        specversion: '1.0',
        id: randomUUID(),
        source: '/services/s20-integration-gateway',
        type: event.type,
        subject: event.subject,
        time: new Date().toISOString(),
        data: event.data,
      }),
    },
  });
}