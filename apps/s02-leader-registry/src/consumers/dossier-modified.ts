// apps/s02-leader-registry/src/consumers/dossier-modified.ts
import { logger } from '../app.js';
import { runIdempotent } from './idempotency.js';
import type { DossierModifiedData, EventEnvelope } from './base.js';

/**
 * RG-27 — qualification de la modification.
 *
 * La décision d'invalider les scénarios et de conserver ou non le leader
 * appartient à S08 (orchestrateur). S08 publie ensuite :
 *  - `leader.conserved` si le leader reste éligible (traité par
 *    leader-conserved.ts) ;
 *  - une nouvelle proposition via l'API S02 sinon.
 *
 * Ce handler trace l'événement côté S02 pour l'observabilité.
 */
export async function onDossierModified(
  envelope: EventEnvelope<DossierModifiedData>,
): Promise<void> {
  await runIdempotent(envelope, async (_tx, data) => {
    if (!data.significant) {
      logger.debug(
        { dossierId: data.dossierId },
        'dossier.modified non significatif — aucune action S02',
      );
      return;
    }
    logger.info(
      {
        dossierId: data.dossierId,
        changedFields: data.changedFields,
        reason: data.reason,
      },
      'dossier.modified significatif — S08 pilote la conservation ou la re-proposition',
    );
  });
}