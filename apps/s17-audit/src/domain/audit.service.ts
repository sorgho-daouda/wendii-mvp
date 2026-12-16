import { prisma, type PrismaTx } from '../infra/prisma.js';
import { Prisma, PrismaClient } from '@prisma/client';
import { computeEntryHash } from '../lib/hash.js';
import { logger } from '../app.js';
import type { AppendResult, AuditEntryInput } from './types.js';

function isUniqueConstraint(err: unknown): boolean {
  return typeof err === 'object' && err !== null && 'code' in err &&
    (err as { code: string }).code === 'P2002';
}

/**
 * Ajoute une entrée au journal d'audit de manière atomique et idempotente.
 *
 * Sérialisation : `SELECT ... FOR UPDATE` sur AuditChainTip (singleton id=1)
 * garantit que deux appends concurrents ne produisent pas deux entrées
 * chaînant le même `prevHash`.
 *
 * Idempotence : `ProcessedEvent` unique sur (source, eventId). Si déjà
 * traité, `duplicate=true` et aucune nouvelle entrée n'est créée.
 */
export async function appendAuditEntry(input: AuditEntryInput): Promise<AppendResult> {
  try {
    return await prisma.$transaction(async (tx: PrismaTx) => {
      // 1. Idempotence
      await tx.processedEvent.create({
        data: { source: input.source, eventId: input.eventId, eventType: input.eventType },
      });

      // 2. Verrou sur la tête de chaîne
      const tipRows = await tx.$queryRaw<Array<{ id: number; last_hash: string; last_id: string | null }>>`
        SELECT id, last_hash, last_id FROM audit_chain_tip WHERE id = 1 FOR UPDATE
      `;
      const tip = tipRows[0];
      if (!tip) throw new Error('audit_chain_tip absent (migration manquante)');

      // 3. Calcul du hash
      const prevHash = tip.last_hash === '' ? null : tip.last_hash;
      const occurredAtIso = input.occurredAt.toISOString();
      const hash = computeEntryHash({
        prevHash,
        eventType: input.eventType,
        subject: input.subject,
        occurredAt: occurredAtIso,
        payload: input.payload,
      });

      // 4. Insertion
      const entry = await tx.auditEntry.create({
        data: {
          eventType: input.eventType,
          subject: input.subject,
          ...(input.subjectType !== undefined ? { subjectType: input.subjectType } : {}),
          ...(input.actor !== undefined ? { actor: input.actor } : {}),
          source: input.source,
          // payload: input.payload,
          payload: input.payload as Prisma.InputJsonValue,
          occurredAt: input.occurredAt,
          ...(input.correlationId !== undefined ? { correlationId: input.correlationId } : {}),
          prevHash,
          hash,
        },
      });

      // 5. Mise à jour de la tête
      await tx.auditChainTip.update({
        where: { id: 1 },
        data: { lastHash: hash, lastId: entry.id },
      });

      return {
        entryId: entry.id,
        sequence: entry.sequence.toString(),
        hash,
        prevHash,
        duplicate: false,
      };
    });
  } catch (err) {
    if (isUniqueConstraint(err)) {
      logger.debug(
        { source: input.source, eventId: input.eventId },
        'Événement déjà audité (idempotence)',
      );
      // Retourner un résultat "duplicate" sans nouvelle entrée
      const existing = await prisma.auditEntry.findFirst({
        where: {
          eventType: input.eventType,
          subject: input.subject,
          source: input.source,
        },
        orderBy: { recordedAt: 'desc' },
      });
      return {
        entryId: existing?.id ?? '',
        sequence: existing?.sequence.toString() ?? '',
        hash: existing?.hash ?? '',
        prevHash: existing?.prevHash ?? null,
        duplicate: true,
      };
    }
    throw err;
  }
}

/** Récupère une entrée par id. */
export async function getAuditEntry(id: string) {
  return prisma.auditEntry.findUnique({ where: { id } });
}

/** Recherche paginée avec filtres. */
export async function searchAudit(query: {
  eventType?: string | undefined;
  subject?: string | undefined;
  correlationId?: string | undefined;
  actor?: string | undefined;
  from?: Date | undefined;
  to?: Date | undefined;
  limit?: number | undefined;
  offset?: number | undefined;
}) {
  const where: Record<string, unknown> = {};
  if (query.eventType !== undefined) where.eventType = query.eventType;
  if (query.subject !== undefined) where.subject = query.subject;
  if (query.correlationId !== undefined) where.correlationId = query.correlationId;
  if (query.actor !== undefined) where.actor = query.actor;
  if (query.from !== undefined || query.to !== undefined) {
    const occurredAt: Record<string, Date> = {};
    if (query.from !== undefined) occurredAt.gte = query.from;
    if (query.to !== undefined) occurredAt.lte = query.to;
    where.occurredAt = occurredAt;
  }

  const limit = Math.min(query.limit ?? 50, 200);
  const offset = query.offset ?? 0;

  const [entries, total] = await Promise.all([
    prisma.auditEntry.findMany({
      where,
      orderBy: { sequence: 'desc' },
      take: limit,
      skip: offset,
    }),
    prisma.auditEntry.count({ where }),
  ]);

  return { total, limit, offset, entries };
}