// apps/s02-leader-registry/src/routes/leader-stats.routes.ts
import type { FastifyPluginAsync } from 'fastify';
import { LeaderStatsQuerySchema } from '../schemas/index.js';
import { getLeaderStats, type StatsFilters } from '../domain/leader-stats.service.js';

const routes: FastifyPluginAsync = async (app) => {
  app.get(
    '/v1/leader-stats',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur', 'assureur'])] },
    async (req) => {
      const query = LeaderStatsQuerySchema.parse(req.query);
      const filters: StatsFilters = {};
      if (query.partner !== undefined) filters.partner = query.partner;
      if (query.branch !== undefined) filters.branch = query.branch;
      if (query.from !== undefined) filters.from = new Date(query.from);
      if (query.to !== undefined) filters.to = new Date(query.to);
      return getLeaderStats(filters);
    },
  );
};

export default routes;