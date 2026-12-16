import { randomUUID } from 'node:crypto';
import type { PrismaTx } from './prisma.js';

export interface DomainEvent {
  type: string;
  subject: string;
  data: Record<string, unknown>;
}

/**
 * Écrit un événement dans l'outbox de la transaction courante.
 * Le relais (eventBus) le publiera après commit.
 */
export async function appendOutbox(
  tx: PrismaTx,
  event: DomainEvent,
): Promise<void> {
  await tx.outboxEntry.create({
    data: {
      id: randomUUID(),
      eventType: event.type,
      subject: event.subject,
      payload: JSON.stringify({
        specversion: '1.0',
        id: randomUUID(),
        source: '/services/s01-partner-referential',
        type: event.type,
        subject: event.subject,
        time: new Date().toISOString(),
        data: event.data,
      }),
    },
  });
}