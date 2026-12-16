// apps/s02-leader-registry/src/domain/leader-conflits.service.ts
import { prisma } from '../infra/prisma.js';
import { cloudEvent } from '../lib/events.js';
import { randomUUID } from 'node:crypto';
import type { DeclareConflictInput, SubmitAppealInput } from '../schemas/index.js';

export async function declareConflict(input: DeclareConflictInput) {
  return prisma.$transaction(async (tx) => {
    const conflict = await tx.conflictDeclaration.create({
      data: {
        partnerId: input.partnerId,
        usagerId: input.usagerId,
        type: input.type,
        severity: input.severity,
        description: input.description ?? null,
      },
    });

    await tx.outboxEntry.create({
      data: {
        id: randomUUID(),
        eventType: 'leader.conflict.detected',
        subject: conflict.id,
        payload: cloudEvent('leader.conflict.detected', conflict.id, {
          conflictId: conflict.id,
          partnerId: input.partnerId,
          usagerId: input.usagerId,
          type: input.type,
          severity: input.severity,
        }),
      },
    });

    return conflict;
  });
}

export async function listConflicts(filters: {
  partnerId?: string;
  usagerId?: string;
  severity?: 'BLOCKING' | 'WARNING';
}) {
  return prisma.conflictDeclaration.findMany({
    where: {
      ...(filters.partnerId ? { partnerId: filters.partnerId } : {}),
      ...(filters.usagerId ? { usagerId: filters.usagerId } : {}),
      ...(filters.severity ? { severity: filters.severity } : {}),
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getConflict(id: string) {
  return prisma.conflictDeclaration.findUnique({ where: { id } });
}

export async function submitAppeal(conflictId: string, input: SubmitAppealInput) {
  return prisma.$transaction(async (tx) => {
    const conflict = await tx.conflictDeclaration.findUnique({ where: { id: conflictId } });
    if (!conflict) throw new Error('Conflit inconnu');

    const appeal = await tx.appeal.create({
      data: {
        conflictId,
        partnerId: input.partnerId,
        status: 'PENDING',
      },
    });

    await tx.outboxEntry.create({
      data: {
        id: randomUUID(),
        eventType: 'appeal.submitted',
        subject: appeal.id,
        payload: cloudEvent('appeal.submitted', appeal.id, {
          appealId: appeal.id,
          conflictId,
          partnerId: input.partnerId,
          motivation: input.motivation,
        }),
      },
    });

    return appeal;
  });
}