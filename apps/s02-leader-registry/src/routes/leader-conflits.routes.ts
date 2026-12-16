// apps/s02-leader-registry/src/routes/leader-conflits.routes.ts
import type { FastifyPluginAsync } from 'fastify';
import {
  DeclareConflictSchema,
  ListConflictsQuerySchema,
  SubmitAppealSchema,
} from '../schemas/index.js';
import {
  declareConflict,
  getConflict,
  listConflicts,
  submitAppeal,
} from '../domain/leader-conflits.service.js';

const routes: FastifyPluginAsync = async (app) => {
  app.post(
    '/v1/leader-conflits',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'assureur'])] },
    async (req, reply) => {
      const input = DeclareConflictSchema.parse(req.body);
      const conflict = await declareConflict(input);
      return reply.status(201).send(conflict);
    },
  );

  app.get(
    '/v1/leader-conflits',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur'])] },
    async (req) => {
      const query = ListConflictsQuerySchema.parse(req.query);
      const filters: {
        partnerId?: string;
        usagerId?: string;
        severity?: 'BLOCKING' | 'WARNING';
      } = {};
      if (query.partnerId !== undefined) filters.partnerId = query.partnerId;
      if (query.usagerId !== undefined) filters.usagerId = query.usagerId;
      if (query.severity !== undefined) filters.severity = query.severity;
      return listConflicts(filters);
    },
  );

  app.get<{ Params: { id: string } }>(
    '/v1/leader-conflits/:id',
    { preHandler: [app.authenticate] },
    async (req, reply) => {
      const conflict = await getConflict(req.params.id);
      if (!conflict) return reply.status(404).send({ error: 'NOT_FOUND' });
      return conflict;
    },
  );

  app.post<{ Params: { id: string } }>(
    '/v1/leader-conflits/:id/appeal',
    { preHandler: [app.authenticate, app.requireRole(['assureur', 'admin'])] },
    async (req, reply) => {
      const input = SubmitAppealSchema.parse(req.body);
      const appeal = await submitAppeal(req.params.id, input);
      return reply.status(201).send(appeal);
    },
  );
};

export default routes;