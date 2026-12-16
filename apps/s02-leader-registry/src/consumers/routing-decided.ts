// apps/s02-leader-registry/src/consumers/routing-decided.ts
import { logger } from '../app.js';
import { runIdempotent } from './idempotency.js';
import type { EventEnvelope, RoutingDecidedData } from './base.js';

/**
 * S02 prend acte de la décision de routage. La création effective des
 * propositions reste déclenchée par S08 via POST /v1/leader-proposals.
 *
 * En Phase 1, ce handler pourra pré-calculer et cacher la liste des
 * apériteurs éligibles par dossier pour accélérer la réponse à S08.
 */
export async function onRoutingDecided(
  envelope: EventEnvelope<RoutingDecidedData>,
): Promise<void> {
  await runIdempotent(envelope, async (_tx, data) => {
    logger.info(
      {
        dossierId: data.dossierId,
        scenarios: data.scenarios,
        eligibleLeaderIds: data.eligibleLeaderIds,
        fastTrack: data.fastTrack,
      },
      'routing.decided reçu',
    );
  });
}