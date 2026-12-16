import Decimal from 'decimal.js';
import { prisma } from '../infra/prisma.js';
import type { PartnerCapacitySummary } from './types.js';

export async function getPartnerCapacity(
  partnerId: string,
  branch: string,
): Promise<PartnerCapacitySummary> {
  const snapshot = await prisma.partnerCapacitySnapshot.findUnique({
    where: { partnerId_branch: { partnerId, branch } },
  });

  const count = await prisma.reservation.count({
    where: { partnerId, branch, status: 'ACTIVE' },
  });

  return {
    partnerId,
    branch,
    reservedTotal: snapshot ? new Decimal(snapshot.reserved).toFixed(2) : '0.00',
    committedTotal: snapshot ? new Decimal(snapshot.committed).toFixed(2) : '0.00',
    activeReservations: count,
  };
}

export async function getDossierCapacitySummary(dossierId: string) {
  const actives = await prisma.reservation.findMany({
    where: { dossierId, status: 'ACTIVE' },
  });

  // Typage explicite du reduce : insensible au fait que Prisma soit `any` ou typé.
  const total: Decimal = actives.reduce(
    (acc: Decimal, r: { amount: Decimal | string }) =>
      acc.plus(new Decimal(r.amount)),
    new Decimal(0),
  );

  return {
    dossierId,
    activeReservations: actives.length,
    totalReserved: total.toFixed(2),
    byPartner: actives.map((r: { partnerId: string; branch: string; amount: Decimal | string }) => ({
      partnerId: r.partnerId,
      branch: r.branch,
      amount: new Decimal(r.amount).toFixed(2),
    })),
  };
}