import { prisma, type PrismaTx } from '../infra/prisma.js';
import { logger } from '../app.js';
import type { EventEnvelope } from './base.js';

function isUniqueConstraint(err: unknown): boolean {
  return typeof err === 'object' && err !== null && 'code' in err &&
    (err as { code: string }).code === 'P2002';
}

export async function runIdempotent<T>(
  envelope: EventEnvelope<T>,
  handler: (tx: PrismaTx, data: T) => Promise<void>,
): Promise<void> {
  try {
    await prisma.$transaction(async (tx) => {
      await tx.processedEvent.create({
        data: { source: envelope.source, eventId: envelope.id, eventType: envelope.type },
      });
      await handler(tx, envelope.data);
    });
  } catch (err) {
    if (isUniqueConstraint(err)) {
      logger.debug({ eventId: envelope.id }, 'Événement déjà traité');
      return;
    }
    throw err;
  }
}