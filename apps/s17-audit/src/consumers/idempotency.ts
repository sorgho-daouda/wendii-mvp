import { logger } from '../app.js';
import type { EventEnvelope } from './base.js';

/**
 * Ce wrapper ne fait qu'un log ; l'idempotence réelle est gérée
 * par `appendAuditEntry` (unique constraint + transaction).
 */
export async function runIdempotent<T>(
  envelope: EventEnvelope<T>,
  handler: (data: T) => Promise<void>,
): Promise<void> {
  try {
    await handler(envelope.data);
  } catch (err) {
    logger.error(
      { err, eventType: envelope.type, eventId: envelope.id },
      'Échec traitement audit',
    );
    throw err;
  }
}