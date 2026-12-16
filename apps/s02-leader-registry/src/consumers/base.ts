// apps/s02-leader-registry/src/consumers/base.ts

/** Enveloppe CloudEvents 1.0 */
export interface EventEnvelope<T = unknown> {
  specversion: '1.0';
  id: string;
  source: string;
  type: string;
  subject: string;
  time: string; // ISO 8601
  data: T;
}

// ---- Payloads des événements consommés ----

export interface DossierSubmittedData {
  dossierId: string;
  formulaire: string;
  version: number;
  sommeAssuree: string; // Decimal sérialisé
  branch: string;
  category: string;
}

export interface DossierModifiedData {
  dossierId: string;
  changedFields: string[];
  significant: boolean;
  reason?: string;
}

export interface RoutingDecidedData {
  dossierId: string;
  scenarios: string[];             // SC-D, SC-R, SC-C, SC-M
  eligibleLeaderIds: string[];
  fastTrack: boolean;
  branch: string;
  category: string;
}

export interface QuotationTimeoutData {
  proposalId: string;
  partnerId: string;
  dossierId: string;
  scenarioId: string;
}

export interface PolicyIssuedData {
  policyId: string;
  dossierId: string;
  partnerId: string;   // leader
  scenarioId: string;
  branch: string;
}

export interface LeaderConservedData {
  dossierId: string;
  scenarioId: string;
  leaderId: string;
  reason?: string;
}

export interface ParameterVersionPublishedData {
  code: string;
  branch: string | null;
  version: number;
}