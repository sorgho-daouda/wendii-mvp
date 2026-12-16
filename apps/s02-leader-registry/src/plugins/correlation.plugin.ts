// apps/s02-leader-registry/src/plugins/correlation.plugin.ts
import fp from 'fastify-plugin';
import { randomUUID } from 'node:crypto';
import type { FastifyPluginAsync, FastifyRequest } from 'fastify';

declare module 'fastify' {
  interface FastifyRequest {
    correlationId: string;
  }
}

const plugin: FastifyPluginAsync = async (app) => {
  app.decorateRequest('correlationId', '');
  app.addHook('onRequest', async (req: FastifyRequest, reply) => {
    const id =
      (req.headers['x-request-id'] as string | undefined) ??
      (req.headers['x-correlation-id'] as string | undefined) ??
      randomUUID();
    req.correlationId = id;
    reply.header('x-request-id', id);
  });
};

export default fp(plugin, { name: 'correlation' });