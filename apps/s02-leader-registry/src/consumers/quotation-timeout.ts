// apps/s02-leader-registry/src/consumers/quotation-timeout.ts
import { randomUUID } from 'node:crypto';
import { logger } from '../app.js';
import { runIdempotent } from './idempotency.js';
import type { EventEnvelope, QuotationTimeoutData } from './base.js';

function cloudEvent(type: string, subject: string, data: Record<string, unknown>): string {
  return JSON.stringify({
    specversion: '1.0',
    id: randomUUID(),
    source: '/services/s02-leader-registry',
    type,
    subject,
    time: new Date().toISOString(),
    data,
  });
}

/**
 * RG-24 - Défaillance de l'apériteur.
 *
 * Sans cotation dans DELAI_COTATION_LEADER, le leadership est retiré
 * (tracé) et la proposition est rouverte aux apériteurs restants.
 *
 * Effets :
 *  - proposition : DESIGNATED -> SENT, designatedId / window / seed effacés
 *  - plafond (RG-25) : activeCount décrémenté pour le partenaire
 *  - événements : leader.failed + leader.reopened
 */
export async function onQuotationTimeout(
  envelope: EventEnvelope<QuotationTimeoutData>,
): Promise<void> {
  await runIdempotent(envelope, async (tx, data) => {
    const proposal = await tx.leaderProposal.findUnique({
      where: { id: data.proposalId },
    });
    if (!proposal) {
      logger.warn({ proposalId: data.proposalId }, 'quotation.timeout pour proposition inconnue');
      return;
    }

    // Ne traiter que si la proposition est bien DESIGNATED vers ce partenaire
    if (proposal.status !== 'DESIGNATED' || proposal.designatedId !== data.partnerId) {
      logger.debug(
        { proposalId: data.proposalId, status: proposal.status, designatedId: proposal.designatedId },
        'quotation.timeout ignoré (état incompatible)',
      );
      return;
    }

    // 1. Retirer le leadership et rouvrir la proposition
    await tx.leaderProposal.update({
      where: { id: data.proposalId },
      data: {
        status: 'SENT',
        designatedId: null,
        windowOpensAt: null,
        windowClosesAt: null,
        arbitrageSeed: null,
      },
    });

    // 2. Libérer une place dans le plafond (RG-25)
    await tx.leaderCapacity.updateMany({
      where: {
        partnerId: data.partnerId,
        branch: proposal.branch,
        activeCount: { gt: 0 },
      },
      data: { activeCount: { decrement: 1 } },
    });

    // 3. Événements outbox
    await tx.outboxEntry.createMany({
      data: [
        {
          id: randomUUID(),
          eventType: 'leader.failed',
          subject: data.proposalId,
          payload: cloudEvent('leader.failed', data.proposalId, {
            proposalId: data.proposalId,
            partnerId: data.partnerId,
            reason: 'QUOTATION_TIMEOUT',
          }),
        },
        {
          id: randomUUID(),
          eventType: 'leader.reopened',
          subject: data.proposalId,
          payload: cloudEvent('leader.reopened', data.proposalId, {
            proposalId: data.proposalId,
            reason: 'QUOTATION_TIMEOUT',
          }),
        },
      ],
    });

    logger.info(
      { proposalId: data.proposalId, partnerId: data.partnerId, branch: proposal.branch },
      'Leadership retiré (quotation.timeout) - proposition rouverte',
    );
  });
}