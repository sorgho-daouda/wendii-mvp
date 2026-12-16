// apps/s02-leader-registry/src/consumers/index.ts
import { registerHandler } from '../infra/consumer.js';
import { onDossierSubmitted } from './dossier-submitted.js';
import { onDossierModified } from './dossier-modified.js';
import { onRoutingDecided } from './routing-decided.js';
import { onQuotationTimeout } from './quotation-timeout.js';
import { onPolicyIssued } from './policy-issued.js';
import { onLeaderConserved } from './leader-conserved.js';
import { onParameterVersionPublished } from './parameter-version-published.js';

export function registerConsumers(): void {
  registerHandler('dossier.submitted', onDossierSubmitted);
  registerHandler('dossier.modified', onDossierModified);
  registerHandler('routing.decided', onRoutingDecided);
  registerHandler('quotation.timeout', onQuotationTimeout);
  registerHandler('policy.issued', onPolicyIssued);
  registerHandler('leader.conserved', onLeaderConserved);
  registerHandler('parameter.version.published', onParameterVersionPublished);
}