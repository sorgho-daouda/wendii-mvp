// apps/s02-leader-registry/src/routes/leaders.routes.ts
import type { FastifyPluginAsync } from 'fastify';
import { z } from 'zod';
import { listLeaders } from '../domain/leaders.service.js';

const QuerySchema = z.object({
  branch: z.string().min(1),
  category: z.string().min(1),
});

const routes: FastifyPluginAsync = async (app) => {
  app.get(
    '/v1/leaders',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'assureur', 'regulateur'])] },
    async (req) => {
      const query = QuerySchema.parse(req.query);
      return listLeaders(query.branch, query.category);
    },
  );
};

export default routes;