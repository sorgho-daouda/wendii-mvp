export interface DispatchPayload {
  proposalId: string;
  dossierId: string;
  partnerId: string;
  branch: string;
  category: string;
  scenarioType: string;
  summary: Record<string, unknown>;
  deadline: string; // ISO 8601
}

export interface DispatchOutcome {
  externalId: string | null;
  httpStatus: number | null;
  durationMs: number;
  responseBody: unknown;
}

export interface PartnerAdapter {
  readonly type: 'API' | 'EDI' | 'PORTAL' | 'MANUAL';
  send(payload: DispatchPayload, endpoint: string | null, credentials: Record<string, string>): Promise<DispatchOutcome>;
}