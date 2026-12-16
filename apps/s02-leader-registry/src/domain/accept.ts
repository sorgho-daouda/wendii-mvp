// apps/s02-leader-registry/src/domain/accept.ts
import { randomUUID } from 'node:crypto';
import { prisma, type PrismaTx } from '../infra/prisma.js';
import { ConflictError } from './errors.js';
import { getParameter } from './parameters.js';
import type { AcceptanceResult } from './types.js';
import type { LeaderProposal } from '../generated/prisma/index.js';

export async function acceptLeaderProposal(
  proposalId: string,
  partnerId: string,
  serverTimestamp: Date,
): Promise<AcceptanceResult> {
  return prisma.$transaction(async (tx: PrismaTx) => {
    const rows = await tx.$queryRaw<LeaderProposal[]>`
      SELECT * FROM leader_proposal
      WHERE id = ${proposalId}
      FOR UPDATE SKIP LOCKED
    `;
    const proposal = rows[0];
    if (!proposal || !['SENT', 'WINDOW_OPEN'].includes(proposal.status)) {
      throw new ConflictError('Proposition non ouverte');
    }

    const capacity = await tx.leaderCapacity.findUnique({
      where: { partnerId_branch: { partnerId, branch: proposal.branch } },
    });
    if (capacity && capacity.activeCount >= capacity.maxCount) {
      throw new ConflictError('Plafond de leaderships atteint');
    }

    const conflit = await tx.conflictDeclaration.findFirst({
      where: { partnerId, usagerId: proposal.dossierId, severity: 'BLOCKING' },
    });
    if (conflit) throw new ConflictError("Conflit d'intérêts");

    const excluded = await tx.exclusionList.findFirst({
      where: { partnerId, dossierId: proposal.dossierId },
    });
    if (excluded) throw new ConflictError("Apériteur exclu par l'usager");

    const acceptance = await tx.leaderAcceptance.create({
      data: {
        proposalId,
        partnerId,
        acceptedAt: serverTimestamp,
        inWindow:
          proposal.status === 'WINDOW_OPEN' &&
          !!proposal.windowOpensAt &&
          !!proposal.windowClosesAt &&
          serverTimestamp >= proposal.windowOpensAt &&
          serverTimestamp <= proposal.windowClosesAt,
        status: 'RECEIVED',
      },
    });

    if (proposal.status === 'SENT') {
      const windowDuration = await getParameter('FENETRE_EGALITE_LEADERSHIP', proposal.branch);
      const closesAt = new Date(serverTimestamp.getTime() + windowDuration * 60_000);
      await tx.leaderProposal.update({
        where: { id: proposalId },
        data: { status: 'WINDOW_OPEN', windowOpensAt: serverTimestamp, windowClosesAt: closesAt },
      });
      await tx.outboxEntry.create({
        data: {
          id: randomUUID(),
          eventType: 'leader.window.opened',
          subject: proposalId,
          payload: JSON.stringify({ proposalId, openedAt: serverTimestamp, closesAt }),
        },
      });
    }

    return { status: 'RECEIVED', acceptanceId: acceptance.id } as AcceptanceResult;
  });
}