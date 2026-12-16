import type { FastifyPluginAsync } from 'fastify';
import {
  LeaderDistributionQuerySchema,
  LeadersQuerySchema,
} from '../schemas/index.js';
import { s02Client } from '../lib/http-clients.js';
import { getCached, setCached } from '../domain/view-cache.service.js';

const routes: FastifyPluginAsync = async (app) => {
  // Tableau de bord de répartition des leaderships (RG-25) — vue dédiée
  // accessible aux participants et au régulateur.
  app.get(
    '/bff/leader-distribution',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur', 'assureur'])] },
    async (req) => {
      const q = LeaderDistributionQuerySchema.parse(req.query);
      const cacheKey = `leader-dist:${q.branch ?? 'all'}:${q.partner ?? 'all'}:${q.from ?? ''}:${q.to ?? ''}`;
      const cached = await getCached<unknown>(cacheKey);
      if (cached) return cached;

      const stats = await s02Client.leaderStats(
        req.rawToken!,
        {
          ...(q.partner !== undefined ? { partner: q.partner } : {}),
          ...(q.branch !== undefined ? { branch: q.branch } : {}),
          ...(q.from !== undefined ? { from: q.from } : {}),
          ...(q.to !== undefined ? { to: q.to } : {}),
        },
        req.correlationId,
      );
      await setCached(cacheKey, stats, 30);
      return stats;
    },
  );

  // Liste des apériteurs disponibles sur une branche/catégorie
  app.get(
    '/bff/leaders',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur', 'assureur'])] },
    async (req) => {
      const q = LeadersQuerySchema.parse(req.query);
      const cacheKey = `leaders:${q.branch}:${q.category}`;
      const cached = await getCached<unknown>(cacheKey);
      if (cached) return cached;

      const leaders = await s02Client.listLeaders(
        req.rawToken!,
        q.branch,
        q.category,
        req.correlationId,
      );
      await setCached(cacheKey, leaders, 30);
      return leaders;
    },
  );
};

export default routes;