import type { FastifyPluginAsync } from 'fastify';
import healthRoutes from './health.routes.js';
import auditRoutes from './audit.routes.js';
import chainRoutes from './chain.routes.js';

const routes: FastifyPluginAsync = async (app) => {
  await app.register(healthRoutes);
  await app.register(auditRoutes);
  await app.register(chainRoutes);
};

export default routes;