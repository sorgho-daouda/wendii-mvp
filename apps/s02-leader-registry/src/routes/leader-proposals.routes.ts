// apps/s02-leader-registry/src/routes/leader-proposals.routes.ts
import type { FastifyPluginAsync } from 'fastify';
import {
  AcceptLeaderProposalSchema,
  CreateLeaderProposalSchema,
} from '../schemas/index.js';
import {
  createLeaderProposal,
  getLeaderProposal,
  getLeaderProposalResult,
} from '../domain/leader-proposal.service.js';
import { acceptLeaderProposal } from '../domain/accept.js';
import { arbitrateLeaderProposal } from '../domain/arbitrate.service.js';

const routes: FastifyPluginAsync = async (app) => {
  // Créer une proposition (appelé par S08)
  app.post(
    '/v1/leader-proposals',
    { preHandler: [app.authenticate, app.requireRole(['admin'])] },
    async (req, reply) => {
      const input = CreateLeaderProposalSchema.parse(req.body);
      const proposal = await createLeaderProposal(input);
      return reply.status(201).send(proposal);
    },
  );

  // État de la proposition
  app.get<{ Params: { id: string } }>(
    '/v1/leader-proposals/:id',
    { preHandler: [app.authenticate] },
    async (req, reply) => {
      const proposal = await getLeaderProposal(req.params.id);
      if (!proposal) return reply.status(404).send({ error: 'NOT_FOUND' });
      return proposal;
    },
  );

  // Acceptation (partenaire ou admin)
  app.post<{ Params: { id: string } }>(
    '/v1/leader-proposals/:id/accept',
    { preHandler: [app.authenticate, app.requireRole(['assureur', 'admin'])] },
    async (req, reply) => {
      const body = AcceptLeaderProposalSchema.parse(req.body ?? {});
      const partnerId = body.partnerId ?? req.user?.partner_id;
      if (!partnerId) {
        return reply.status(400).send({ error: 'PARTNER_ID_REQUIRED' });
      }
      const result = await acceptLeaderProposal(req.params.id, partnerId, new Date());
      return reply.send(result);
    },
  );

  // Arbitrage (déclenché à la fermeture de la fenêtre)
  app.post<{ Params: { id: string } }>(
    '/v1/leader-proposals/:id/arbitrate',
    { preHandler: [app.authenticate, app.requireRole(['admin'])] },
    async (req, reply) => {
      const result = await arbitrateLeaderProposal(req.params.id);
      return reply.send(result);
    },
  );

  // Résultat
  app.get<{ Params: { id: string } }>(
    '/v1/leader-proposals/:id/result',
    { preHandler: [app.authenticate] },
    async (req, reply) => {
      const result = await getLeaderProposalResult(req.params.id);
      if (!result) return reply.status(404).send({ error: 'NOT_FOUND' });
      return result;
    },
  );
};

export default routes;