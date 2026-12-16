export interface EventEnvelope<T = unknown> {
  specversion: '1.0';
  id: string;
  source: string;
  type: string;
  subject: string;
  time: string;
  data: T;
}

export interface LeaderProposalSentData {
  proposalId: string;
  dossierId: string;
  branch: string;
  category: string;
  scenarioType: string;
  eligiblePartnerIds: string[];
  fastTrack: boolean;
  sentAt: string;
}