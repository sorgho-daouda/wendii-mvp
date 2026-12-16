// apps/s02-leader-registry/src/domain/leader-capacity.service.ts
import { prisma } from '../infra/prisma.js';
import { cloudEvent } from '../lib/events.js';
import { randomUUID } from 'node:crypto';
import type { UpdateCapacityInput } from '../schemas/index.js';

export async function getCapacity(partnerId: string, branch: string) {
  return prisma.leaderCapacity.findUnique({
    where: { partnerId_branch: { partnerId, branch } },
  });
}

export async function listCapacities(filters: { branch?: string; partnerId?: string }) {
  return prisma.leaderCapacity.findMany({
    where: {
      ...(filters.branch ? { branch: filters.branch } : {}),
      ...(filters.partnerId ? { partnerId: filters.partnerId } : {}),
    },
    orderBy: [{ branch: 'asc' }, { partnerId: 'asc' }],
  });
}

export async function updateCapacity(partnerId: string, input: UpdateCapacityInput) {
  return prisma.$transaction(async (tx) => {
    const capacity = await tx.leaderCapacity.upsert({
      where: {
        partnerId_branch: { partnerId, branch: input.branch },
      },
      update: { maxCount: input.maxCount },
      create: {
        partnerId,
        branch: input.branch,
        maxCount: input.maxCount,
        activeCount: 0,
      },
    });

    await tx.outboxEntry.create({
      data: {
        id: randomUUID(),
        eventType: 'leader.capacity.updated',
        subject: `${partnerId}:${input.branch}`,
        payload: cloudEvent('leader.capacity.updated', `${partnerId}:${input.branch}`, {
          partnerId,
          branch: input.branch,
          maxCount: input.maxCount,
          activeCount: capacity.activeCount,
        }),
      },
    });

    return capacity;
  });
}