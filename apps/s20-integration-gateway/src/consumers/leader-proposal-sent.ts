import { logger } from '../app.js';
import { runIdempotent } from './idempotency.js';
import { dispatchToPartner } from '../domain/dispatch.service.js';
import type { EventEnvelope, LeaderProposalSentData } from './base.js';

/**
 * Consomme `leader.proposal.sent` (S02) et envoie une proposition
 * à chaque partenaire éligible via son canal actif.
 * En Phase 0, un partenaire sans canal configuré est simplement ignoré
 * (le dispatch est laissé à l'opérateur via /v1/quotations/manual).
 */
export async function onLeaderProposalSent(
  envelope: EventEnvelope<LeaderProposalSentData>,
): Promise<void> {
  await runIdempotent(envelope, async (_tx, data) => {
    const deadline = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

    for (const partnerId of data.eligiblePartnerIds) {
      try {
        const result = await dispatchToPartner({
          proposalId: data.proposalId,
          dossierId: data.dossierId,
          partnerId,
          kind: 'LEADER_PROPOSAL',
          branch: data.branch,
          category: data.category,
          scenarioType: data.scenarioType,
          summary: {
            branch: data.branch,
            category: data.category,
            scenarioType: data.scenarioType,
            fastTrack: data.fastTrack,
          },
          deadline,
        });
        logger.info(
          { proposalId: data.proposalId, partnerId, dispatchId: result.dispatchId, status: result.status },
          'Dispatch envoyé',
        );
      } catch (err) {
        logger.warn(
          { err, proposalId: data.proposalId, partnerId },
          'Dispatch impossible (canal manquant ?)',
        );
      }
    }
  });
}