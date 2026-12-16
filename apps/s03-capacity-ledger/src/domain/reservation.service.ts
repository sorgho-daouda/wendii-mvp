import Decimal from 'decimal.js';
import { prisma, type PrismaTx } from '../infra/prisma.js';
import { appendOutbox } from '../infra/outbox.js';
import { ConflictError, NotFoundError } from './errors.js';
import type {
  ReleaseReason,
  ReleaseResult,
  ReserveInput,
  ReserveResult,
  ReservationView,
} from './types.js';

function toView(r: {
  id: string;
  dossierId: string;
  scenarioId: string;
  partnerId: string;
  branch: string;
  amount: Decimal;
  status: string;
  reason: string | null;
  createdAt: Date;
  releasedAt: Date | null;
}): ReservationView {
  return {
    id: r.id,
    dossierId: r.dossierId,
    scenarioId: r.scenarioId,
    partnerId: r.partnerId,
    branch: r.branch,
    amount: r.amount.toFixed(2),
    status: r.status as ReservationView['status'],
    reason: r.reason,
    createdAt: r.createdAt,
    releasedAt: r.releasedAt,
  };
}

/**
 * RG-08 — Réserve la capacité d'un intervenant sur un dossier.
 *
 * Non-additivité garantie par @@unique([dossierId, partnerId]) :
 *   - si aucune réservation n'existe → création avec `amount`
 *   - si une réservation ACTIVE existe → on conserve le MAXIMUM
 *     (le montant ne peut qu'augmenter ; jamais baisser, pour ne pas
 *      violer la règle « une seule capacité = le maximum »)
 *   - si une réservation RELEASED existe → on la réactive
 */
export async function reserveCapacity(input: ReserveInput): Promise<ReserveResult> {
  const amount = new Decimal(input.amount);
  if (amount.lte(0)) {
    throw new ConflictError('Le montant réservé doit être strictement positif');
  }

  return prisma.$transaction(async (tx: PrismaTx) => {
    const existing = await tx.reservation.findUnique({
      where: {
        dossierId_partnerId: {
          dossierId: input.dossierId,
          partnerId: input.partnerId,
        },
      },
    });

    // Cas 1 : aucune réservation → création
    if (!existing) {
      const created = await tx.reservation.create({
        data: {
          dossierId: input.dossierId,
          scenarioId: input.scenarioId,
          partnerId: input.partnerId,
          branch: input.branch,
          amount: amount.toString(),
          status: 'ACTIVE',
        },
      });

      await tx.capacityMovement.create({
        data: {
          reservationId: created.id,
          partnerId: input.partnerId,
          branch: input.branch,
          action: 'RESERVED',
          amount: amount.toString(),
        },
      });

      await updateSnapshot(tx, input.partnerId, input.branch, amount);
      await appendOutbox(tx, {
        type: 'capacity.reserved',
        subject: created.id,
        data: {
          reservationId: created.id,
          dossierId: input.dossierId,
          scenarioId: input.scenarioId,
          partnerId: input.partnerId,
          branch: input.branch,
          amount: amount.toString(),
        },
      });

      return { reservation: toView(created), increased: true, previousAmount: null };
    }

    // Cas 2 : réservation ACTIVE existante → MAXIMUM (jamais de baisse)
    if (existing.status === 'ACTIVE') {
      const current = new Decimal(existing.amount);
      if (amount.lte(current)) {
        // Le nouveau besoin est ≤ capacité déjà réservée : pas d'augmentation
        return { reservation: toView(existing), increased: false, previousAmount: current.toFixed(2) };
      }
      const delta = amount.minus(current);
      const updated = await tx.reservation.update({
        where: { id: existing.id },
        data: {
          amount: amount.toString(),
          scenarioId: input.scenarioId,
        },
      });
      await tx.capacityMovement.create({
        data: {
          reservationId: updated.id,
          partnerId: input.partnerId,
          branch: input.branch,
          action: 'INCREASED',
          amount: delta.toString(),
        },
      });
      await updateSnapshot(tx, input.partnerId, input.branch, delta);
      await appendOutbox(tx, {
        type: 'capacity.reserved',
        subject: updated.id,
        data: {
          reservationId: updated.id,
          dossierId: input.dossierId,
          partnerId: input.partnerId,
          branch: input.branch,
          amount: amount.toString(),
          previousAmount: current.toFixed(2),
          increased: true,
        },
      });
      return { reservation: toView(updated), increased: true, previousAmount: current.toFixed(2) };
    }

    // Cas 3 : réservation RELEASED ou CLOSED → réactivation
    const reactivated = await tx.reservation.update({
      where: { id: existing.id },
      data: {
        amount: amount.toString(),
        scenarioId: input.scenarioId,
        status: 'ACTIVE',
        reason: null,
        releasedAt: null,
      },
    });
    await tx.capacityMovement.create({
      data: {
        reservationId: reactivated.id,
        partnerId: input.partnerId,
        branch: input.branch,
        action: 'RESERVED',
        amount: amount.toString(),
      },
    });
    await updateSnapshot(tx, input.partnerId, input.branch, amount);
    await appendOutbox(tx, {
      type: 'capacity.reserved',
      subject: reactivated.id,
      data: {
        reservationId: reactivated.id,
        dossierId: input.dossierId,
        partnerId: input.partnerId,
        branch: input.branch,
        amount: amount.toString(),
        reactivated: true,
      },
    });
    return {
      reservation: toView(reactivated),
      increased: true,
      previousAmount: existing.amount.toFixed(2),
    };
  });
}

/**
 * Libère une réservation (EXPIRED, WITHDRAWN, SCENARIO_DISCARDED, POLICY_ISSUED, USER_CANCELLED).
 * Idempotent : si déjà libérée, renvoie l'état existant sans erreur.
 */
export async function releaseCapacity(
  reservationId: string,
  reason: ReleaseReason,
): Promise<ReleaseResult> {
  return prisma.$transaction(async (tx: PrismaTx) => {
    const existing = await tx.reservation.findUnique({ where: { id: reservationId } });
    if (!existing) throw new NotFoundError('Réservation introuvable');

    if (existing.status === 'RELEASED') {
      return { reservation: toView(existing), alreadyReleased: true };
    }

    const released = await tx.reservation.update({
      where: { id: reservationId },
      data: { status: 'RELEASED', reason, releasedAt: new Date() },
    });

    await tx.capacityMovement.create({
      data: {
        reservationId,
        partnerId: existing.partnerId,
        branch: existing.branch,
        action: 'RELEASED',
        amount: existing.amount.toString(),
        reason,
      },
    });

    // Décrémente le snapshot
    await updateSnapshot(tx, existing.partnerId, existing.branch, existing.amount.neg());

    await appendOutbox(tx, {
      type: 'capacity.released',
      subject: reservationId,
      data: {
        reservationId,
        dossierId: existing.dossierId,
        partnerId: existing.partnerId,
        branch: existing.branch,
        amount: existing.amount.toString(),
        reason,
      },
    });

    return { reservation: toView(released), alreadyReleased: false };
  });
}

/** Libère toutes les réservations ACTIVE d'un dossier (fin de cycle, expiration). */
export async function releaseDossierReservations(
  dossierId: string,
  reason: ReleaseReason,
): Promise<{ released: number }> {
  return prisma.$transaction(async (tx: PrismaTx) => {
    const actives = await tx.reservation.findMany({
      where: { dossierId, status: 'ACTIVE' },
    });

    for (const r of actives) {
      await tx.reservation.update({
        where: { id: r.id },
        data: { status: 'RELEASED', reason, releasedAt: new Date() },
      });
      await tx.capacityMovement.create({
        data: {
          reservationId: r.id,
          partnerId: r.partnerId,
          branch: r.branch,
          action: 'RELEASED',
          amount: r.amount.toString(),
          reason,
        },
      });
      await updateSnapshot(tx, r.partnerId, r.branch, r.amount.neg());
      await appendOutbox(tx, {
        type: 'capacity.released',
        subject: r.id,
        data: {
          reservationId: r.id,
          dossierId,
          partnerId: r.partnerId,
          branch: r.branch,
          amount: r.amount.toString(),
          reason,
        },
      });
    }

    return { released: actives.length };
  });
}

export async function getReservation(id: string): Promise<ReservationView | null> {
  const r = await prisma.reservation.findUnique({ where: { id } });
  return r ? toView(r) : null;
}

export async function listReservationsByDossier(dossierId: string): Promise<ReservationView[]> {
  const rows = await prisma.reservation.findMany({
    where: { dossierId },
    orderBy: [{ partnerId: 'asc' }],
  });
  return rows.map(toView);
}

async function updateSnapshot(
  tx: PrismaTx,
  partnerId: string,
  branch: string,
  delta: Decimal,
): Promise<void> {
  await tx.partnerCapacitySnapshot.upsert({
    where: { partnerId_branch: { partnerId, branch } },
    update: {
      reserved: { increment: delta.toString() },
    },
    create: {
      partnerId,
      branch,
      reserved: delta.toString(),
    },
  });
}