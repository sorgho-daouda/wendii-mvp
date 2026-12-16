import { prisma } from '../infra/prisma.js';
import { computeEntryHash } from '../lib/hash.js';
import type { ChainVerificationResult } from './types.js';

/**
 * Vérifie l'intégrité de la chaîne de hash sur tout ou partie des entrées.
 * - Si `limit` est fourni, vérifie les `limit` dernières entrées.
 * - Sinon, vérifie toute la chaîne (⚠️ coûteux sur gros volume).
 */
export async function verifyChain(limit?: number): Promise<ChainVerificationResult> {
  const entries = await prisma.auditEntry.findMany({
    orderBy: { sequence: 'asc' },
    ...(limit !== undefined ? { take: -limit } : {}),
  });

  if (entries.length === 0) {
    return {
      valid: true,
      checkedEntries: 0,
      lastVerifiedId: null,
      brokenAtId: null,
      brokenAtSequence: null,
    };
  }

  let prevHash: string | null = entries[0]!.prevHash;
  let lastVerifiedId: string | null = null;

  for (const entry of entries) {
    const expected = computeEntryHash({
      prevHash,
      eventType: entry.eventType,
      subject: entry.subject,
      occurredAt: entry.occurredAt.toISOString(),
      payload: entry.payload as Record<string, unknown>,
    });

    if (expected !== entry.hash) {
      return {
        valid: false,
        checkedEntries: entries.length,
        lastVerifiedId,
        brokenAtId: entry.id,
        brokenAtSequence: entry.sequence.toString(),
        reason: `Hash mismatch at sequence ${entry.sequence}: expected ${expected}, got ${entry.hash}`,
      };
    }

    if (entry.prevHash !== prevHash) {
      return {
        valid: false,
        checkedEntries: entries.length,
        lastVerifiedId,
        brokenAtId: entry.id,
        brokenAtSequence: entry.sequence.toString(),
        reason: `prevHash mismatch at sequence ${entry.sequence}`,
      };
    }

    prevHash = entry.hash;
    lastVerifiedId = entry.id;
  }

  return {
    valid: true,
    checkedEntries: entries.length,
    lastVerifiedId,
    brokenAtId: null,
    brokenAtSequence: null,
  };
}

/** Vérifie la chaîne et enregistre un checkpoint. */
export async function verifyAndCheckpoint(): Promise<ChainVerificationResult> {
  const result = await verifyChain(1000);
  const entries = await prisma.auditEntry.findMany({
    orderBy: { sequence: 'desc' },
    take: 1,
  });
  const lastEntry = entries[0];

  await prisma.chainCheckpoint.create({
    data: {
      fromId: result.checkedEntries > 0 ? result.lastVerifiedId ?? '' : '',
      toId: lastEntry?.id ?? '',
      entryCount: result.checkedEntries,
      lastHash: lastEntry?.hash ?? '',
      status: result.valid ? 'VALID' : 'BROKEN',
    },
  });

  return result;
}