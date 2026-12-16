// apps/s02-leader-registry/src/domain/leader-stats.service.ts
import { prisma } from '../infra/prisma.js';

export interface StatsFilters {
  partner?: string;
  branch?: string;
  from?: Date;
  to?: Date;
}

export async function getLeaderStats(filters: StatsFilters) {
  const range = {
    ...(filters.from ? { gte: filters.from } : {}),
    ...(filters.to ? { lte: filters.to } : {}),
  };
  const createdAt = Object.keys(range).length > 0 ? range : undefined;

  const where = {
    ...(filters.branch ? { branch: filters.branch } : {}),
    ...(createdAt ? { createdAt } : {}),
  };

  const [total, designated, proposals] = await Promise.all([
    prisma.leaderProposal.count({ where }),
    prisma.leaderProposal.count({ where: { ...where, status: 'DESIGNATED' } }),
    prisma.leaderProposal.findMany({
      where,
      select: {
        id: true,
        branch: true,
        designatedId: true,
        windowOpensAt: true,
        windowClosesAt: true,
        status: true,
      },
    }),
  ]);

  const byPartner: Record<string, number> = {};
  let windowTotalMs = 0;
  let windowCount = 0;

  for (const p of proposals) {
    if (p.designatedId) {
      byPartner[p.designatedId] = (byPartner[p.designatedId] ?? 0) + 1;
    }
    if (p.windowOpensAt && p.windowClosesAt) {
      windowTotalMs += p.windowClosesAt.getTime() - p.windowOpensAt.getTime();
      windowCount += 1;
    }
  }

  const filteredByPartner = filters.partner
    ? { [filters.partner]: byPartner[filters.partner] ?? 0 }
    : byPartner;

  return {
    totalProposals: total,
    totalDesignated: designated,
    attributionRate: total === 0 ? 0 : designated / total,
    averageWindowMs: windowCount === 0 ? 0 : Math.round(windowTotalMs / windowCount),
    designationsByPartner: filteredByPartner,
    range: { from: filters.from?.toISOString() ?? null, to: filters.to?.toISOString() ?? null },
  };
}