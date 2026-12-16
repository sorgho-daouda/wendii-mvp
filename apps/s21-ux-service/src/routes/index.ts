import type { FastifyPluginAsync } from 'fastify';
import healthRoutes from './health.routes.js';
import portalRoutes from './portal.routes.js';
import parametersRoutes from './parameters.routes.js';
import leadersRoutes from './leaders.routes.js';

const routes: FastifyPluginAsync = async (app) => {
  await app.register(healthRoutes);
  await app.register(portalRoutes);
  await app.register(parametersRoutes);
  await app.register(leadersRoutes);
};

export default routes;