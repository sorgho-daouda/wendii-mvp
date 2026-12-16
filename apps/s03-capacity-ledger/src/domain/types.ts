import type { Decimal } from 'decimal.js';

export interface ReservationView {
  id: string;
  dossierId: string;
  scenarioId: string;
  partnerId: string;
  branch: string;
  amount: string;
  status: 'ACTIVE' | 'RELEASED' | 'CLOSED';
  reason: string | null;
  createdAt: Date;
  releasedAt: Date | null;
}

export interface ReserveInput {
  dossierId: string;
  scenarioId: string;
  partnerId: string;
  branch: string;
  amount: Decimal | string;
}

export interface ReserveResult {
  reservation: ReservationView;
  /** true si le montant a augmenté (upsert sur max), false si inchangé */
  increased: boolean;
  previousAmount: string | null;
}

export interface ReleaseResult {
  reservation: ReservationView;
  /** true si la réservation était déjà RELEASED (idempotence) */
  alreadyReleased: boolean;
}

export type ReleaseReason =
  | 'EXPIRED'
  | 'WITHDRAWN'
  | 'SCENARIO_DISCARDED'
  | 'POLICY_ISSUED'
  | 'USER_CANCELLED';

export interface PartnerCapacitySummary {
  partnerId: string;
  branch: string;
  reservedTotal: string;   // somme des réservations ACTIVE
  committedTotal: string;  // somme des polices émises (à venir)
  activeReservations: number;
}