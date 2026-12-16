// apps/s02-leader-registry/src/domain/arbitrate.service.ts
import { prisma, type PrismaTx } from '../infra/prisma.js';
import { weightedDraw } from './draw.js';
import { ConflictError } from './errors.js';
import { cloudEvent } from '../lib/events.js';
import { randomUUID } from 'node:crypto';
import { logger } from '../app.js';
import type { LeaderProposal } from '../generated/prisma/index.js';

interface ArbitrageOutcome {
  proposalId: string;
  status: string;
  designatedId: string | null;
  seed: string | null;
  scores: Record<string, number> | null;
}

export async function arbitrateLeaderProposal(proposalId: string): Promise<ArbitrageOutcome> {
  return prisma.$transaction(async (tx: PrismaTx) => {
    // 1. Verrou
    const rows = await tx.$queryRaw<LeaderProposal[]>`
      SELECT * FROM leader_proposal WHERE id = ${proposalId} FOR UPDATE SKIP LOCKED
    `;
    const proposal = rows[0];
    if (!proposal) throw new ConflictError('Proposition inconnue');
    if (!['WINDOW_OPEN', 'WINDOW_CLOSED'].includes(proposal.status)) {
      throw new ConflictError(`Arbitrage impossible (statut ${proposal.status})`);
    }

    // 2. Acceptations retenues
    const acceptances = await tx.leaderAcceptance.findMany({
      where: { proposalId, status: 'RECEIVED' },
    });

    if (acceptances.length === 0) {
      await tx.leaderProposal.update({
        where: { id: proposalId },
        data: { status: 'FAILED' },
      });
      await tx.outboxEntry.create({
        data: {
          id: randomUUID(),
          eventType: 'leader.failed',
          subject: proposalId,
          payload: cloudEvent('leader.failed', proposalId, {
            proposalId,
            reason: 'NO_ACCEPTANCE',
          }),
        },
      });
      return { proposalId, status: 'FAILED', designatedId: null, seed: null, scores: null };
    }

    // 3. Poids (Phase 0 : rotation uniquement)
    const weights = { rotation: 1.0, capacite: 0, qualite: 0 };
    const seed = randomUUID();

    // 4. Tirage
    const drawInput = acceptances.map((a) => ({
      partnerId: a.partnerId,
      rotationScore: 1.0,
      capacityScore: 0,
      qualityScore: 0,
    }));
    const drawResult = weightedDraw(drawInput, weights, seed);

    // 5. Persister le résultat
    await tx.arbitrageResult.create({
      data: {
        proposalId,
        seed,
        weights,
        scores: drawResult.scores,
        designatedId: drawResult.designatedId,
      },
    });

    await tx.leaderProposal.update({
      where: { id: proposalId },
      data: {
        status: 'DESIGNATED',
        designatedId: drawResult.designatedId,
        arbitrageSeed: seed,
      },
    });

    // 6. Incrémenter le plafond (RG-25)
    await tx.leaderCapacity.upsert({
      where: {
        partnerId_branch: { partnerId: drawResult.designatedId, branch: proposal.branch },
      },
      update: { activeCount: { increment: 1 } },
      create: {
        partnerId: drawResult.designatedId,
        branch: proposal.branch,
        activeCount: 1,
        maxCount: 5,
      },
    });

    // 7. Événements
    await tx.outboxEntry.createMany({
      data: [
        {
          id: randomUUID(),
          eventType: 'leader.arbitrated',
          subject: proposalId,
          payload: cloudEvent('leader.arbitrated', proposalId, {
            proposalId,
            seed,
            weights,
            scores: drawResult.scores,
            designatedId: drawResult.designatedId,
          }),
        },
        {
          id: randomUUID(),
          eventType: 'leader.designated',
          subject: proposalId,
          payload: cloudEvent('leader.designated', proposalId, {
            proposalId,
            designatedId: drawResult.designatedId,
          }),
        },
      ],
    });

    logger.info({ proposalId, designatedId: drawResult.designatedId, seed }, 'Arbitrage effectué');
    return {
      proposalId,
      status: 'DESIGNATED',
      designatedId: drawResult.designatedId,
      seed,
      scores: drawResult.scores,
    };
  });
}