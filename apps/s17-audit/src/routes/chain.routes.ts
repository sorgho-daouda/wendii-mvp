import type { FastifyPluginAsync } from 'fastify';
import { ChainVerifyQuerySchema } from '../schemas/index.js';
import { verifyChain, verifyAndCheckpoint } from '../domain/chain.service.js';

const routes: FastifyPluginAsync = async (app) => {
  // Vérifie la chaîne (limit optionnelle = N dernières entrées)
  app.get(
    '/v1/audit/chain/verify',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur'])] },
    async (req) => {
      const q = ChainVerifyQuerySchema.parse(req.query);
      return verifyChain(q.limit);
    },
  );

  // Vérifie et enregistre un checkpoint
  app.post(
    '/v1/audit/chain/checkpoint',
    { preHandler: [app.authenticate, app.requireRole(['admin'])] },
    async () => verifyAndCheckpoint(),
  );

  // Historique des checkpoints
  app.get(
    '/v1/audit/chain/checkpoints',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur'])] },
    async () => {
      const { prisma } = await import('../infra/prisma.js');
      return prisma.chainCheckpoint.findMany({ orderBy: { checkedAt: 'desc' }, take: 50 });
    },
  );
};

export default routes;