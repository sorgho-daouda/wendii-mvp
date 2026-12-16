import type { FastifyPluginAsync } from 'fastify';
import {
  completeReviewCampaign,
  recordReviewDecision,
  startReviewCampaign,
} from '../domain/review/review.service.js';

const routes: FastifyPluginAsync = async (app) => {
  app.post(
    '/v1/parameters/review',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'gouvernance'])] },
    async (req, reply) => {
      const body = req.body as { code: string; createdBy: string };
      const campaign = await startReviewCampaign(body.code, body.createdBy);
      return reply.status(201).send(campaign);
    },
  );

  app.patch<{ Params: { id: string } }>(
    '/v1/parameters/review/:id/complete',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'gouvernance'])] },
    async (req) => {
      const body = req.body as { decidedBy: string };
      return completeReviewCampaign(req.params.id, body.decidedBy);
    },
  );

  app.post<{ Params: { id: string } }>(
    '/v1/parameters/review/:id/decisions',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'gouvernance'])] },
    async (req, reply) => {
      const body = req.body as {
        parameterCode: string;
        branch?: string;
        decision: 'KEPT' | 'CHANGED';
        decidedBy: string;
      };
      const item = await recordReviewDecision(
        req.params.id,
        body.parameterCode,
        body.branch ?? null,
        body.decision,
        body.decidedBy,
      );
      return reply.status(201).send(item);
    },
  );
};

export default routes;