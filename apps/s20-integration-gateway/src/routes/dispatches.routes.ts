import type { FastifyPluginAsync } from 'fastify';
import { DispatchSchema } from '../schemas/index.js';
import {
  dispatchToPartner,
  getDispatch,
  listDispatchesByProposal,
} from '../domain/dispatch.service.js';

const routes: FastifyPluginAsync = async (app) => {
  // Envoi manuel d'une proposition (utilisé en test / recette)
  app.post(
    '/v1/dispatches',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'system'])] },
    async (req, reply) => {
      const body = DispatchSchema.parse(req.body);
      const result = await dispatchToPartner(body);
      return reply.status(202).send(result);
    },
  );

  app.get<{ Params: { id: string } }>(
    '/v1/dispatches/:id',
    { preHandler: [app.authenticate] },
    async (req) => getDispatch(req.params.id),
  );

  app.get<{ Querystring: { proposalId: string } }>(
    '/v1/dispatches',
    { preHandler: [app.authenticate] },
    async (req) => listDispatchesByProposal(req.query.proposalId),
  );
};

export default routes;