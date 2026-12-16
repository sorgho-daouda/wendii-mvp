// apps/s01-partner-referential/src/routes/index.ts
import type { FastifyPluginAsync } from 'fastify';
import healthRoutes from './health.routes.js';
import parametersRoutes from './parameters.routes.js';
import partnersRoutes from './partners.routes.js';
import appetitesRoutes from './appetites.routes.js';
import registryRoutes from './registry.routes.js';
import reviewRoutes from './review.routes.js';

/**
 * Agrégateur des routes HTTP de S01.
 * Enregistré par `buildApp()` dans `app.ts`.
 *
 * Ordre d'enregistrement :
 *   1. health       → /health, /ready (publics, pas de JWT)
 *   2. parameters   → /v1/parameters/* (RG-31 : cohérence, validation)
 *   3. partners     → /v1/partners/*
 *   4. appetites    → /v1/appetites/* (éligibilité SC-D, RG-16)
 *   5. registry     → /v1/leaders-registry/* (RG-01)
 *   6. review       → /v1/parameters/review/* (revue annuelle)
 */
const routes: FastifyPluginAsync = async (app) => {
  await app.register(healthRoutes);
  await app.register(parametersRoutes);
  await app.register(partnersRoutes);
  await app.register(appetitesRoutes);
  await app.register(registryRoutes);
  await app.register(reviewRoutes);
};

export default routes;