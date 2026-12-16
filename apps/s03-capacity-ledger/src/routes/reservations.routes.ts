import type { FastifyPluginAsync } from 'fastify';
import { ReserveSchema, ReleaseSchema, DossierReleaseSchema } from '../schemas/index.js';
import {
  getReservation,
  listReservationsByDossier,
  releaseCapacity,
  releaseDossierReservations,
  reserveCapacity,
} from '../domain/reservation.service.js';

const routes: FastifyPluginAsync = async (app) => {
  // Réservation (appelé par S08)
  app.post(
    '/v1/reservations',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'system'])] },
    async (req, reply) => {
      const body = ReserveSchema.parse(req.body);
      const result = await reserveCapacity(body);
      return reply.status(201).send(result);
    },
  );

  // Consulter une réservation
  app.get<{ Params: { id: string } }>(
    '/v1/reservations/:id',
    { preHandler: [app.authenticate] },
    async (req, reply) => {
      const r = await getReservation(req.params.id);
      if (!r) return reply.status(404).send({ error: 'NOT_FOUND' });
      return r;
    },
  );

  // Lister les réservations d'un dossier
  app.get<{ Querystring: { dossierId: string } }>(
    '/v1/reservations',
    { preHandler: [app.authenticate] },
    async (req) => {
      return listReservationsByDossier(req.query.dossierId);
    },
  );

  // Libérer une réservation
  app.post<{ Params: { id: string } }>(
    '/v1/reservations/:id/release',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'system'])] },
    async (req, reply) => {
      const body = ReleaseSchema.parse(req.body);
      const result = await releaseCapacity(req.params.id, body.reason);
      return reply.send(result);
    },
  );

  // Libérer toutes les réservations d'un dossier (fin de cycle)
  app.post<{ Params: { dossierId: string } }>(
    '/v1/reservations/dossier/:dossierId/release',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'system'])] },
    async (req) => {
      const body = DossierReleaseSchema.parse(req.body);
      return releaseDossierReservations(req.params.dossierId, body.reason);
    },
  );
};

export default routes;