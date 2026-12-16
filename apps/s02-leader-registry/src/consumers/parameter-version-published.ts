// apps/s02-leader-registry/src/consumers/parameter-version-published.ts
import { logger } from '../app.js';
import { invalidateParameterCache } from '../domain/parameters.js';
import { runIdempotent } from './idempotency.js';
import type { EventEnvelope, ParameterVersionPublishedData } from './base.js';

/**
 * S01 a publié une nouvelle version d'un paramètre
 * (FENETRE_EGALITE_LEADERSHIP, PLAFOND_LEADERSHIPS_ACTIFS, etc.).
 * On invalide le cache local pour que la prochaine lecture aille chercher
 * la nouvelle valeur auprès de S01.
 */
export async function onParameterVersionPublished(
  envelope: EventEnvelope<ParameterVersionPublishedData>,
): Promise<void> {
  await runIdempotent(envelope, async (_tx, data) => {
    invalidateParameterCache(data.code, data.branch);
    logger.info(
      { code: data.code, branch: data.branch, version: data.version },
      'Cache paramètre invalidé',
    );
  });
}