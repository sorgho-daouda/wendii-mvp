// apps/s02-leader-registry/src/consumers/policy-issued.ts
import { logger } from '../app.js';
import { runIdempotent } from './idempotency.js';
import type { EventEnvelope, PolicyIssuedData } from './base.js';

/**
 * RG-25 — Libération du plafond à l'émission de la police.
 *
 * Le compteur `LeaderCapacity.activeCount` a été incrémenté au moment de
 * la désignation (leader.designated). Il est décrémenté ici, à l'émission,
 * ce qui libère une place pour de futurs leaderships du même apériteur
 * sur la même branche.
 */
export async function onPolicyIssued(
  envelope: EventEnvelope<PolicyIssuedData>,
): Promise<void> {
  await runIdempotent(envelope, async (tx, data) => {
    const result = await tx.leaderCapacity.updateMany({
      where: {
        partnerId: data.partnerId,
        branch: data.branch,
        activeCount: { gt: 0 }, // garde-fou : pas de négatif
      },
      data: { activeCount: { decrement: 1 } },
    });

    if (result.count === 0) {
      logger.warn(
        { partnerId: data.partnerId, branch: data.branch, policyId: data.policyId },
        'policy.issued : aucun compteur à décrémenter (déjà libéré ou jamais incrémenté)',
      );
      return;
    }

    logger.info(
      { partnerId: data.partnerId, branch: data.branch, policyId: data.policyId },
      'Plafond libéré (policy.issued)',
    );
  });
}