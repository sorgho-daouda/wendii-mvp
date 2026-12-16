// apps/s02-leader-registry/src/routes/leader-capacity.routes.ts
import type { FastifyPluginAsync } from 'fastify';
import { ListCapacityQuerySchema, UpdateCapacitySchema } from '../schemas/index.js';
import {
  getCapacity,
  listCapacities,
  updateCapacity,
} from '../domain/leader-capacity.service.js';

const routes: FastifyPluginAsync = async (app) => {
  app.get(
    '/v1/leader-capacity',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur'])] },
    async (req) => {
      const query = ListCapacityQuerySchema.parse(req.query);
      const filters: { branch?: string; partnerId?: string } = {};
      if (query.branch !== undefined) filters.branch = query.branch;
      if (query.partnerId !== undefined) filters.partnerId = query.partnerId;
      return listCapacities(filters);
    },
  );

  app.get<{ Params: { partnerId: string }; Querystring: { branch: string } }>(
    '/v1/leader-capacity/:partnerId',
    { preHandler: [app.authenticate] },
    async (req, reply) => {
      const capacity = await getCapacity(req.params.partnerId, req.query.branch);
      if (!capacity) return reply.status(404).send({ error: 'NOT_FOUND' });
      return capacity;
    },
  );

  app.put<{ Params: { partnerId: string } }>(
    '/v1/leader-capacity/:partnerId',
    { preHandler: [app.authenticate, app.requireRole(['admin'])] },
    async (req, reply) => {
      const input = UpdateCapacitySchema.parse(req.body);
      const capacity = await updateCapacity(req.params.partnerId, input);
      return reply.send(capacity);
    },
  );
};

export default routes;