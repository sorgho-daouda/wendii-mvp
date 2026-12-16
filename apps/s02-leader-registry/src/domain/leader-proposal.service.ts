// apps/s02-leader-registry/src/domain/leader-proposal.service.ts
import { prisma } from '../infra/prisma.js';
import { cloudEvent } from '../lib/events.js';
import { randomUUID } from 'node:crypto';
import type { CreateLeaderProposalInput } from '../schemas/index.js';

export async function createLeaderProposal(input: CreateLeaderProposalInput) {
  return prisma.$transaction(async (tx) => {
    const proposal = await tx.leaderProposal.create({
      data: {
        dossierId: input.dossierId,
        branch: input.branch,
        category: input.category,
        scenarioType: input.scenarioType,
        status: 'SENT',
        sentAt: new Date(),
        fastTrack: input.fastTrack,
      },
    });

    if (input.excludedPartnerIds.length > 0) {
      await tx.exclusionList.createMany({
        data: input.excludedPartnerIds.map((partnerId) => ({
          dossierId: input.dossierId,
          partnerId,
        })),
        skipDuplicates: true,
      });
    }

    await tx.outboxEntry.create({
      data: {
        id: randomUUID(),
        eventType: 'leader.proposal.sent',
        subject: proposal.id,
        payload: cloudEvent('leader.proposal.sent', proposal.id, {
          proposalId: proposal.id,
          dossierId: input.dossierId,
          branch: input.branch,
          category: input.category,
          scenarioType: input.scenarioType,
          eligiblePartnerIds: input.eligiblePartnerIds,
          fastTrack: input.fastTrack,
          sentAt: proposal.sentAt!.toISOString(),
        }),
      },
    });

    return proposal;
  });
}

export async function getLeaderProposal(id: string) {
  return prisma.leaderProposal.findUnique({
    where: { id },
    include: { acceptances: true, result: true },
  });
}

export async function getLeaderProposalResult(id: string) {
  const proposal = await prisma.leaderProposal.findUnique({
    where: { id },
    include: { result: true, acceptances: true },
  });
  if (!proposal) return null;
  return {
    proposalId: proposal.id,
    status: proposal.status,
    designatedId: proposal.designatedId,
    seed: proposal.result?.seed ?? null,
    weights: proposal.result?.weights ?? null,
    scores: proposal.result?.scores ?? null,
    acceptances: proposal.acceptances.map((a) => ({
      partnerId: a.partnerId,
      acceptedAt: a.acceptedAt,
      inWindow: a.inWindow,
      status: a.status,
    })),
  };
}