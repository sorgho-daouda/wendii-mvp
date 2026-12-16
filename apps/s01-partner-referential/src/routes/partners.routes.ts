import type { FastifyPluginAsync } from 'fastify';
import { CreatePartnerSchema } from '../domain/partners/partner.types.js';
import { createPartner } from '../domain/partners/partner.service.js';
import { prisma } from '../infra/prisma.js';

const routes: FastifyPluginAsync = async (app) => {
  app.get(
    '/v1/partners',
    { preHandler: [app.authenticate] },
    async () => prisma.partner.findMany({ orderBy: { code: 'asc' } }),
  );

  app.post(
    '/v1/partners',
    { preHandler: [app.authenticate, app.requireRole(['admin'])] },
    async (req, reply) => {
      const input = CreatePartnerSchema.parse(req.body);
      const created = await createPartner(input);
      return reply.status(201).send(created);
    },
  );
};

export default routes;