export type ChannelType = 'API' | 'EDI' | 'PORTAL' | 'MANUAL';
export type DispatchKind = 'LEADER_PROPOSAL' | 'DIRECT_QUOTATION';
export type DispatchStatus = 'PENDING' | 'SENT' | 'ACKED' | 'FAILED';
export type QuotationKind = 'ACCEPTANCE' | 'QUOTATION' | 'DECLINE';
export type QuotationStatus = 'RECEIVED' | 'VALIDATED' | 'REJECTED';

export interface DispatchResult {
  dispatchId: string;
  status: DispatchStatus;
  externalId: string | null;
  error: string | null;
}