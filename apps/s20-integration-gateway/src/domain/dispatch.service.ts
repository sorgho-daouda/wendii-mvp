import { randomUUID } from 'node:crypto';
import { prisma, type PrismaTx } from '../infra/prisma.js';
import { appendOutbox } from '../infra/outbox.js';
import { loadPartnerCredentials } from '../lib/vault.js';
import { httpAdapter } from '../adapters/http.adapter.js';
import { manualAdapter } from '../adapters/manual.adapter.js';
import { ConflictError, NotFoundError } from './errors.js';
import type { DispatchKind, DispatchResult } from './types.js';
import type { DispatchPayload } from '../adapters/types.js';

const ADAPTERS = { API: httpAdapter, MANUAL: manualAdapter };

export interface DispatchInput {
  proposalId: string;
  dossierId: string;
  partnerId: string;
  kind: DispatchKind;
  branch: string;
  category: string;
  scenarioType: string;
  summary: Record<string, unknown>;
  deadline: string;
}

/**
 * Envoie une proposition (apérition ou cotation directe) à un partenaire.
 * - Sélectionne le canal actif (API prioritaire, MANUAL en repli).
 * - Charge les credentials (Vault en Phase 1, env en Phase 0).
 * - Envoie via l'adaptateur.
 * - Trace dispatch + outbound_call_log + événements.
 */
export async function dispatchToPartner(input: DispatchInput): Promise<DispatchResult> {
  // 1. Trouver le canal actif (préférer API puis MANUAL)
  const channels = await prisma.integrationChannel.findMany({
    where: { partnerId: input.partnerId, active: true },
    orderBy: { channelType: 'asc' },
  });
  const apiChannel = channels.find((c) => c.channelType === 'API');
  const manualChannel = channels.find((c) => c.channelType === 'MANUAL');
  const channel = apiChannel ?? manualChannel;
  if (!channel) {
    throw new NotFoundError(`Aucun canal actif pour ${input.partnerId}`);
  }

  // 2. Créer le dispatch en PENDING (transaction)
  const dispatch = await prisma.$transaction(async (tx: PrismaTx) => {
    return tx.partnerDispatch.create({
      data: {
        channelId: channel.id,
        proposalId: input.proposalId,
        dossierId: input.dossierId,
        partnerId: input.partnerId,
        kind: input.kind,
        status: 'PENDING',
      },
    });
  });

  // 3. Adapter
  const adapter = ADAPTERS[channel.channelType as keyof typeof ADAPTERS] ?? manualAdapter;
  const credentials = await loadPartnerCredentials(input.partnerId, channel.vaultPath);

  const payload: DispatchPayload = {
    proposalId: input.proposalId,
    dossierId: input.dossierId,
    partnerId: input.partnerId,
    branch: input.branch,
    category: input.category,
    scenarioType: input.scenarioType,
    summary: input.summary,
    deadline: input.deadline,
  };

  const startedAt = Date.now();
  try {
    const outcome = await adapter.send(payload, channel.endpoint, credentials as Record<string, string>);
    const durationMs = outcome.durationMs || Date.now() - startedAt;

    return await prisma.$transaction(async (tx: PrismaTx) => {
      const updated = await tx.partnerDispatch.update({
        where: { id: dispatch.id },
        data: {
          status: 'SENT',
          externalId: outcome.externalId,
          sentAt: new Date(),
          attemptCount: { increment: 1 },
        },
      });

      /* await tx.outboundCallLog.create({
        data: {
          dispatchId: dispatch.id,
          requestId: randomUUID(),
          httpStatus: outcome.httpStatus,
          durationMs,
          requestBody: payload as object,
          responseBody: (outcome.responseBody as object | null) ?? undefined,
        },
      }); */

        await tx.outboundCallLog.create({
        data: {
          dispatchId: dispatch.id,
          requestId: randomUUID(),
          httpStatus: outcome.httpStatus,
          durationMs,
          requestBody: payload as object,
          // spread conditionnel : n'ajouter responseBody que s'il est défini
          ...(outcome.responseBody !== null && outcome.responseBody !== undefined
            ? { responseBody: outcome.responseBody as object }
            : {}),
        },
      });

      await appendOutbox(tx, {
        type: 'dispatch.sent',
        subject: dispatch.id,
        data: {
          dispatchId: dispatch.id,
          partnerId: input.partnerId,
          proposalId: input.proposalId,
          dossierId: input.dossierId,
          channelType: channel.channelType,
          externalId: outcome.externalId,
        },
      });

      return {
        dispatchId: updated.id,
        status: 'SENT' as const,
        externalId: updated.externalId,
        error: null,
      };
    });
  } catch (err) {
    const message = (err as Error).message;

    return await prisma.$transaction(async (tx: PrismaTx) => {
      const updated = await tx.partnerDispatch.update({
        where: { id: dispatch.id },
        data: {
          status: 'FAILED',
          lastError: message.slice(0, 500),
          attemptCount: { increment: 1 },
        },
      });

      await tx.outboundCallLog.create({
        data: {
          dispatchId: dispatch.id,
          requestId: randomUUID(),
          error: message.slice(0, 500),
          requestBody: payload as object,
        },
      });

      await appendOutbox(tx, {
        type: 'dispatch.failed',
        subject: dispatch.id,
        data: {
          dispatchId: dispatch.id,
          partnerId: input.partnerId,
          proposalId: input.proposalId,
          error: message.slice(0, 200),
        },
      });

      return {
        dispatchId: updated.id,
        status: 'FAILED' as const,
        externalId: null,
        error: message,
      };
    });
  }
}

export async function getDispatch(id: string) {
  const dispatch = await prisma.partnerDispatch.findUnique({ where: { id } });
  if (!dispatch) throw new NotFoundError('Dispatch introuvable');
  return dispatch;
}

export async function listDispatchesByProposal(proposalId: string) {
  return prisma.partnerDispatch.findMany({
    where: { proposalId },
    orderBy: { createdAt: 'desc' },
  });
}