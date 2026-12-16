import type { FastifyPluginAsync } from 'fastify';
import { z } from 'zod';
import { getPartnerCapacity, getDossierCapacitySummary } from '../domain/capacity.service.js';

const CapacityQuerySchema = z.object({
  branch: z.string().min(1),
});

const DossierQuerySchema = z.object({
  dossierId: z.string().min(1),
});

const routes: FastifyPluginAsync = async (app) => {
  // Vue de capacité d'un partenaire sur une branche
  app.get<{ Params: { partnerId: string } }>(
    '/v1/capacity/:partnerId',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur', 'assureur'])] },
    async (req) => {
      const query = CapacityQuerySchema.parse(req.query);
      return getPartnerCapacity(req.params.partnerId, query.branch);
    },
  );

  // Vue agrégée par dossier (utilisée par S08 / S17)
  app.get(
    '/v1/capacity/dossier',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur'])] },
    async (req) => {
      const query = DossierQuerySchema.parse(req.query);
      return getDossierCapacitySummary(query.dossierId);
    },
  );
};

export default routes;