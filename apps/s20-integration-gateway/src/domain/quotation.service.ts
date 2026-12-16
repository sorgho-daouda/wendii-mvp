import { randomUUID } from 'node:crypto';
import { Prisma } from '@prisma/client';
import Decimal from 'decimal.js';
import { prisma, type PrismaTx } from '../infra/prisma.js';
import { appendOutbox } from '../infra/outbox.js';
import { NotFoundError } from './errors.js';
import type { QuotationKind } from './types.js';

export interface InboundQuotationInput {
  channelId: string;
  dispatchId?: string | null;
  dossierId: string;
  scenarioId?: string | null;
  partnerId: string;
  proposalId?: string | null;
  externalRef?: string | null;
  kind: QuotationKind;
  payload: Record<string, unknown>;
  prime?: string;
  currency?: string;
}

/**
 * Enregistre une cotation ou acceptation reçue d'un partenaire.
 * Émet `quotation.received` (consommé par S08, S02).
 */
export async function recordInboundQuotation(input: InboundQuotationInput) {
  return prisma.$transaction(async (tx: PrismaTx) => {
    const channel = await tx.integrationChannel.findUnique({
      where: { id: input.channelId },
    });
    if (!channel) throw new NotFoundError('Canal introuvable');

    const prime = input.prime !== undefined ? new Decimal(input.prime) : null;

    const quotation = await tx.inboundQuotation.create({
      data: {
        channelId: input.channelId,
        dispatchId: input.dispatchId ?? null,
        dossierId: input.dossierId,
        scenarioId: input.scenarioId ?? null,
        partnerId: input.partnerId,
        proposalId: input.proposalId ?? null,
        externalRef: input.externalRef ?? null,
        kind: input.kind,
        payload: input.payload as Prisma.InputJsonValue,
        // payload: input.payload,
        prime: prime !== null ? prime.toString() : null,
        // prime: prime?.toString(),
        currency: input.currency ?? 'MAD',
        status: 'RECEIVED',
      },
    });

    // Ack le dispatch associé si présent
    if (input.dispatchId) {
      await tx.partnerDispatch.updateMany({
        where: { id: input.dispatchId, status: { in: ['PENDING', 'SENT'] } },
        data: { status: 'ACKED', ackedAt: new Date() },
      });
    }

    await appendOutbox(tx, {
      type: 'quotation.received',
      subject: quotation.id,
      data: {
        quotationId: quotation.id,
        partnerId: input.partnerId,
        dossierId: input.dossierId,
        proposalId: input.proposalId ?? null,
        kind: input.kind,
        prime: prime?.toFixed(2) ?? null,
      },
    });

    return quotation;
  });
}

export async function listQuotationsByDossier(dossierId: string) {
  return prisma.inboundQuotation.findMany({
    where: { dossierId },
    orderBy: { receivedAt: 'desc' },
  });
}

export async function getQuotation(id: string) {
  const quotation = await prisma.inboundQuotation.findUnique({ where: { id } });
  if (!quotation) throw new NotFoundError('Cotation introuvable');
  return quotation;
}

export async function validateQuotation(id: string) {
  const quotation = await getQuotation(id);
  if (quotation.status !== 'RECEIVED') {
    throw new Error(`Impossible de valider une cotation ${quotation.status}`);
  }
  return prisma.inboundQuotation.update({
    where: { id },
    data: { status: 'VALIDATED', validatedAt: new Date() },
  });
}