// apps/s02-leader-registry/src/consumers/idempotency.ts
import { prisma, type PrismaTx } from '../infra/prisma.js';
import { logger } from '../app.js';
import type { EventEnvelope } from './base.js';

function isUniqueConstraint(err: unknown): boolean {
  return (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    (err as { code: string }).code === 'P2002'
  );
}

/**
 * Exécute `handler` dans une transaction, en garantissant qu'un même
 * événement (source + id) n'est traité qu'une seule fois.
 *
 * Le `ProcessedEvent` est inséré DANS la transaction : si le handler échoue,
 * tout est annulé (le message sera re-livré). Si deux instances traitent
 * l'événement en parallèle, la contrainte unique départage : l'une réussit,
 * l'autre reçoit P2002 et sort proprement (idempotence).
 */
export async function runIdempotent<T>(
  envelope: EventEnvelope<T>,
  handler: (tx: PrismaTx, data: T) => Promise<void>,
): Promise<void> {
  try {
    await prisma.$transaction(async (tx) => {
      await tx.processedEvent.create({
        data: {
          source: envelope.source,
          eventId: envelope.id,
          eventType: envelope.type,
        },
      });
      await handler(tx, envelope.data);
    });
  } catch (err) {
    if (isUniqueConstraint(err)) {
      logger.debug(
        { eventId: envelope.id, eventType: envelope.type },
        'Événement déjà traité (idempotence)',
      );
      return;
    }
    throw err;
  }
}