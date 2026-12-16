// apps/s02-leader-registry/src/consumers/dossier-submitted.ts
import { logger } from '../app.js';
import { runIdempotent } from './idempotency.js';
import type { DossierSubmittedData, EventEnvelope } from './base.js';

/**
 * S02 est informé de la soumission d'un dossier.
 *
 * S02 ne crée PAS de proposition à ce stade : c'est S08 qui appelle
 * POST /v1/leader-proposals lorsque la décision de routage est prise.
 * Ce handler sert la traçabilité (S17 journalise déjà l'événement) et
 * pourra, en Phase 1, pré-chauffer un cache d'éligibilité par dossier.
 */
export async function onDossierSubmitted(
  envelope: EventEnvelope<DossierSubmittedData>,
): Promise<void> {
  await runIdempotent(envelope, async (_tx, data) => {
    logger.info(
      { dossierId: data.dossierId, branch: data.branch, category: data.category },
      'dossier.submitted reçu',
    );
  });
}