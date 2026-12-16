import type { FastifyPluginAsync } from 'fastify';
import { ParameterQuerySchema } from '../schemas/index.js';
import { s01Client } from '../lib/http-clients.js';
import { getCached, setCached } from '../domain/view-cache.service.js';

const routes: FastifyPluginAsync = async (app) => {
  // Lit un paramètre via S01 (avec cache local court)
  app.get<{ Params: { code: string } }>(
    '/bff/parameters/:code',
    { preHandler: [app.authenticate] },
    async (req) => {
      const query = ParameterQuerySchema.parse(req.query);
      const branch = query.branch ?? null;
      const cacheKey = `param:${req.params.code}:${branch ?? 'global'}`;

      const cached = await getCached<unknown>(cacheKey);
      if (cached) return cached;

      const result = await s01Client.getParameter(
        req.rawToken!,
        req.params.code,
        branch ?? undefined,
        req.correlationId,
      );
      await setCached(cacheKey, result, 60);
      return result;
    },
  );

  // Vérifie la cohérence des délais d'une branche (RG-31)
  app.get<{ Querystring: { branch: string } }>(
    '/bff/parameters/coherence-check',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur', 'assureur'])] },
    async (req) => {
      const branch = req.query.branch;
      if (!branch) throw app.httpErrors.badRequest('branch requis');
      const cacheKey = `coherence:${branch}`;
      const cached = await getCached<unknown>(cacheKey);
      if (cached) return cached;
      const result = await s01Client.coherenceCheck(req.rawToken!, branch, req.correlationId);
      await setCached(cacheKey, result, 30);
      return result;
    },
  );
};

export default routes;