import { registerHandler } from '../infra/consumer.js';
import { onLeaderProposalSent } from './leader-proposal-sent.js';

export function registerConsumers(): void {
  registerHandler('leader.proposal.sent', onLeaderProposalSent);
}