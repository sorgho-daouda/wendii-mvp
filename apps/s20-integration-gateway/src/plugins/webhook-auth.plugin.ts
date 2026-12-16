import fp from 'fastify-plugin';
import { loadConfig } from '../config.js';
import type { FastifyPluginAsync, FastifyRequest } from 'fastify';

const config = loadConfig();

const plugin: FastifyPluginAsync = async (app) => {
  app.decorate('authenticateWebhook', async (req: FastifyRequest) => {
    const secret = req.headers['x-webhook-secret'];
    if (typeof secret !== 'string' || secret !== config.S20_WEBHOOK_SECRET) {
      throw app.httpErrors.unauthorized('Webhook secret invalide');
    }
    // Phase 1 : vérifier `x-partner-key` via Vault (loadPartnerCredentials)
  });
};

export default fp(plugin, { name: 'webhook-auth' });