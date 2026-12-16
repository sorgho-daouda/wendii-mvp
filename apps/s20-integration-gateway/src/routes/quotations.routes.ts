import type { FastifyPluginAsync } from 'fastify';
import { ManualQuotationSchema } from '../schemas/index.js';
import {
  getQuotation,
  listQuotationsByDossier,
  recordInboundQuotation,
  validateQuotation,
} from '../domain/quotation.service.js';
import { getChannel } from '../domain/channel.service.js';

const routes: FastifyPluginAsync = async (app) => {
  // Saisie manuelle d'une cotation (opérateur)
  app.post(
    '/v1/quotations/manual',
    { preHandler: [app.authenticate, app.requireRole(['admin'])] },
    async (req, reply) => {
      const body = ManualQuotationSchema.parse(req.body);
      // Sélectionner un canal MANUAL ou API existant pour le partenaire
      const channel =
        (await getChannel(body.partnerId, 'MANUAL').catch(() => null)) ??
        (await getChannel(body.partnerId, 'API').catch(() => null));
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
      return reply.status(201).send(q);
    },
  );

  app.get<{ Querystring: { dossierId: string } }>(
    '/v1/quotations',
    { preHandler: [app.authenticate] },
    async (req) => listQuotationsByDossier(req.query.dossierId),
  );

  app.get<{ Params: { id: string } }>(
    '/v1/quotations/:id',
    { preHandler: [app.authenticate] },
    async (req) => getQuotation(req.params.id),
  );

  app.post<{ Params: { id: string } }>(
    '/v1/quotations/:id/validate',
    { preHandler: [app.authenticate, app.requireRole(['admin'])] },
    async (req) => validateQuotation(req.params.id),
  );
};

export default routes;