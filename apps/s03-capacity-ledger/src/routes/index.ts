import type { FastifyPluginAsync } from 'fastify';
import healthRoutes from './health.routes.js';
import reservationsRoutes from './reservations.routes.js';
import capacityRoutes from './capacity.routes.js';

const routes: FastifyPluginAsync = async (app) => {
  await app.register(healthRoutes);
  await app.register(reservationsRoutes);
  await app.register(capacityRoutes);
};

export default routes;