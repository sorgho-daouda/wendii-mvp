// apps/s02-leader-registry/src/domain/leaders.service.ts
import { prisma } from '../infra/prisma.js';

/**
 * Liste des apériteurs avec leur disponibilité (plafond RG-25).
 * En Phase 0, la source de vérité du registre est S01 ; cette vue
 * expose l'état local de capacité, filtrée par branche et catégorie.
 *
 * En Phase 1, un appel à S01 (GET /v1/leaders-registry) enrichira la vue.
 */
export async function listLeaders(branch: string, _category: string) {
  const capacities = await prisma.leaderCapacity.findMany({
    where: { branch },
    orderBy: { partnerId: 'asc' },
  });

  return capacities.map((c) => ({
    partnerId: c.partnerId,
    branch: c.branch,
    activeCount: c.activeCount,
    maxCount: c.maxCount,
    available: Math.max(0, c.maxCount - c.activeCount),
    atCeiling: c.activeCount >= c.maxCount,
  }));
}