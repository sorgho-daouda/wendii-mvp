import type { FastifyPluginAsync } from 'fastify';
import { AuditQuerySchema } from '../schemas/index.js';
import { getAuditEntry, searchAudit } from '../domain/audit.service.js';

const routes: FastifyPluginAsync = async (app) => {
  // Recherche paginée avec filtres
  app.get(
    '/v1/audit',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur'])] },
    async (req) => {
      const q = AuditQuerySchema.parse(req.query);
      return searchAudit({
        eventType: q.eventType,
        subject: q.subject,
        correlationId: q.correlationId,
        actor: q.actor,
        from: q.from ? new Date(q.from) : undefined,
        to: q.to ? new Date(q.to) : undefined,
        limit: q.limit,
        offset: q.offset,
      });
    },
  );

  // Détail d'une entrée
  app.get<{ Params: { id: string } }>(
    '/v1/audit/:id',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur'])] },
    async (req, reply) => {
      const entry = await getAuditEntry(req.params.id);
      if (!entry) return reply.status(404).send({ error: 'NOT_FOUND' });
      return entry;
    },
  );
};

export default routes;