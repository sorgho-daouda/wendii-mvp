import type { FastifyPluginAsync } from 'fastify';
import { WebhookQuotationSchema } from '../schemas/index.js';
import { recordInboundQuotation } from '../domain/quotation.service.js';
import { getChannel } from '../domain/channel.service.js';

const routes: FastifyPluginAsync = async (app) => {
  // Webhook partenaire : POST une acceptation, cotation ou déclin
  // Auth : header `x-webhook-secret` (Phase 0). Phase 1 : `x-partner-key` via Vault.
  app.post(
    '/webhooks/partners/quotation',
    { preHandler: [app.authenticateWebhook] },
    async (req, reply) => {
      const body = WebhookQuotationSchema.parse(req.body);
      const channel =
        (await getChannel(body.partnerId, 'API').catch(() => null)) ??
        (await getChannel(body.partnerId, 'MANUAL').catch(() => null));
      if (!channel) return reply.status(404).send({ error: 'NO_CHANNEL_FOR_PARTNER' });

      const q = await recordInboundQuotation({
        channelId: channel.id,
        dispatchId: body.dispatchId ?? null,
        dossierId: body.dossierId,
        scenarioId: body.scenarioId ?? null,
        partnerId: body.partnerId,
        proposalId: body.proposalId ?? null,
        externalRef: body.externalRef ?? null,
        kind: body.kind,
        payload: body.payload,
        ...(body.prime !== undefined ? { prime: body.prime } : {}),
        ...(body.currency !== undefined ? { currency: body.currency } : {}),
      });
      return reply.status(201).send({ id: q.id, status: q.status });
    },
  );
};

export default routes;