import type { FastifyPluginAsync } from 'fastify';
import {
  SetParameterSchema,
  ValidateParameterSetSchema,
} from '../domain/parameters/parameter.types.js';
import {
  coherenceCheck,
  getActiveParameter,
  setParameter,
  validateParameterSet,
} from '../domain/parameters/parameter.service.js';

const routes: FastifyPluginAsync = async (app) => {
  /* app.get<{ Params: { code: string }; Querystring: { branch?: string } }>(
    '/v1/parameters/:code',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur'])] },
    async (req, reply) => {
      const param = await getActiveParameter(req.params.code, req.query.branch);
      if (!param) return reply.status(404).send({ error: 'NOT_FOUND' });
      return param;
    },
  ); */

  app.post<{ Params: { code: string } }>(
  '/v1/parameters/:code/validate',
  { preHandler: [app.authenticate, app.requireRole(['admin'])] },
  async (req, reply) => {
    const body = req.body as { branch?: string; values: Record<string, unknown>; actor: string };
    const result = await validateParameterSet({
      branch: body.branch,
      values: body.values,
      actor: body.actor,
    });
    return reply.send(result);
  },
);

  app.post(
    '/v1/parameters',
    { preHandler: [app.authenticate, app.requireRole(['admin'])] },
    async (req, reply) => {
      const input = SetParameterSchema.parse(req.body);
      const created = await setParameter(input);
      return reply.status(201).send(created);
    },
  );

  // RG-31 : valider un jeu de paramètres
  // ------- commenté 04-11-2026
 /*  app.post(
    '/v1/parameters/:code/validate',
    { preHandler: [app.authenticate, app.requireRole(['admin'])] },
    async (req, reply) => {
      const parsed = ValidateParameterSetSchema.parse({
        ...(req.body as object),
        branch: (req.params as { code: string }).code ? (req.body as any).branch : undefined,
      });
      const result = await validateParameterSet(parsed);
      return reply.send(result);
    },
  ); */

  // RG-31 : vérifier la cohérence des délais actifs d'une branche
  app.get<{ Querystring: { branch?: string } }>(
    '/v1/parameters/coherence-check',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur', 'assureur'])] },
    async (req) => coherenceCheck(req.query.branch ?? null),
  );
};

export default routes;