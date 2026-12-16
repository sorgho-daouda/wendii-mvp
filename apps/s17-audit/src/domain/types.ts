export interface AuditEntryInput {
  source: string;
  eventId: string;
  eventType: string;
  subject: string;
  subjectType?: string | undefined;
  actor?: string | undefined;
  payload: Record<string, unknown>;
  occurredAt: Date;
  correlationId?: string | undefined;
}

export interface AppendResult {
  entryId: string;
  sequence: string;
  hash: string;
  prevHash: string | null;
  /** true si l'événement était déjà traité (idempotence) */
  duplicate: boolean;
}

export interface AuditQuery {
  eventType?: string | undefined;
  subject?: string | undefined;
  correlationId?: string | undefined;
  actor?: string | undefined;
  from?: Date | undefined;
  to?: Date | undefined;
  limit?: number | undefined;
  offset?: number | undefined;
}

export interface ChainVerificationResult {
  valid: boolean;
  checkedEntries: number;
  lastVerifiedId: string | null;
  brokenAtId: string | null;
  brokenAtSequence: string | null;
  reason?: string | undefined;
}