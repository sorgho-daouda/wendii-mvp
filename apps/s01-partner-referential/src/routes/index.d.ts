import type { FastifyPluginAsync } from 'fastify';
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
declare const routes: FastifyPluginAsync;
export default routes;
//# sourceMappingURL=index.d.ts.map