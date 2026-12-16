import type { FastifyPluginAsync } from 'fastify';
import healthRoutes from './health.routes.js';
import channelsRoutes from './channels.routes.js';
import dispatchesRoutes from './dispatches.routes.js';
import quotationsRoutes from './quotations.routes.js';
import webhooksRoutes from './webhooks.routes.js';

const routes: FastifyPluginAsync = async (app) => {
  await app.register(healthRoutes);
  await app.register(channelsRoutes);
  await app.register(dispatchesRoutes);
  await app.register(quotationsRoutes);
  await app.register(webhooksRoutes);
};

export default routes;