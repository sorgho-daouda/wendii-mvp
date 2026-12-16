// apps/s02-leader-registry/src/consumers/leader-conserved.ts
import { logger } from '../app.js';
import { runIdempotent } from './idempotency.js';
import type { EventEnvelope, LeaderConservedData } from './base.js';

/**
 * RG-27 — S08 a décidé (après qualification significative) que le leader
 * reste éligible et le conserve. S02 en prend acte : la proposition reste
 * DESIGNATED, aucune nouvelle proposition n'est émise.
 *
 * S17 journalise déjà l'événement ; ce handler est une trace locale S02.
 */
export async function onLeaderConserved(
  envelope: EventEnvelope<LeaderConservedData>,
): Promise<void> {
  await runIdempotent(envelope, async (_tx, data) => {
    logger.info(
      {
        dossierId: data.dossierId,
        scenarioId: data.scenarioId,
        leaderId: data.leaderId,
      },
      'Leader conservé après modification significative (RG-27)',
    );
  });
}