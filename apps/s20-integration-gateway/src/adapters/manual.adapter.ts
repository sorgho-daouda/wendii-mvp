import type { DispatchOutcome, PartnerAdapter } from './types.js';

/**
 * Adapter MANUAL : le dispatch est simplement marqué "SENT" avec un
 * externalId interne. L'opérateur enverra manuellement (email, portail)
 * et la réponse sera saisie via POST /v1/quotations/manual.
 */
export const manualAdapter: PartnerAdapter = {
  type: 'MANUAL',
  async send(payload): Promise<DispatchOutcome> {
    return {
      externalId: `manual:${payload.proposalId}:${payload.partnerId}`,
      httpStatus: null,
      durationMs: 0,
      responseBody: { queued: true },
    };
  },
};