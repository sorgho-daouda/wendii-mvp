import fp from 'fastify-plugin';
import type { FastifyPluginAsync } from 'fastify';
import { ZodError } from 'zod';
import { AdapterError, ConflictError, NotFoundError } from '../domain/errors.js';

const plugin: FastifyPluginAsync = async (app) => {
  app.setErrorHandler((err, req, reply) => {
    req.log.error({ err }, 'Erreur requête');

    if (err instanceof ZodError) {
      return reply.status(400).send({
        error: 'VALIDATION_ERROR',
        details: err.flatten(),
        requestId: req.correlationId,
      });
    }
    if (err instanceof NotFoundError) {
      return reply.status(404).send({ error: 'NOT_FOUND', message: err.message, requestId: req.correlationId });
    }
    if (err instanceof ConflictError) {
      return reply.status(409).send({ error: 'CONFLICT', message: err.message, requestId: req.correlationId });
    }
    if (err instanceof AdapterError) {
      return reply.status(502).send({ error: 'ADAPTER_ERROR', message: err.message, adapter: err.adapterType, requestId: req.correlationId });
    }

    const status = err.statusCode ?? 500;
    return reply.status(status).send({
      error: err.code ?? 'INTERNAL_ERROR',
      message: status >= 500 ? 'Erreur interne' : err.message,
      requestId: req.correlationId,
    });
  });
};

export default fp(plugin, { name: 'error' });