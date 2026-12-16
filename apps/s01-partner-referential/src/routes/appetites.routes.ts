import type { FastifyPluginAsync } from 'fastify';
import { CreateAppetiteSchema } from '../domain/partners/partner.types.js';
import { createAppetite, listEligibleForDirect } from '../domain/partners/partner.service.js';

const routes: FastifyPluginAsync = async (app) => {
  app.post(
    '/v1/appetites',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'assureur'])] },
    async (req, reply) => {
      const input = CreateAppetiteSchema.parse(req.body);
      const created = await createAppetite(input);
      return reply.status(201).send(created);
    },
  );

  // RG-16 : assureurs éligibles SC-D pour une garantie et une somme donnée
  app.get<{ Querystring: { branch: string; category: string; guarantee: string; sumInsured: string } }>(
    '/v1/appetites/eligible-direct',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'assureur', 'regulateur'])] },
    async (req) => {
      const { branch, category, guarantee, sumInsured } = req.query;
      return listEligibleForDirect(branch, category, guarantee, sumInsured);
    },
  );
};

export default routes;