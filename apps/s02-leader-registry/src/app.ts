// apps/s02-leader-registry/src/app.ts (extrait)
import Fastify from 'fastify';
import sensible from '@fastify/sensible';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import pino from 'pino';
import { loadConfig } from './config.js';
import correlationPlugin from './plugins/correlation.plugin.js';
import authPlugin from './plugins/auth.plugin.js';
import errorPlugin from './plugins/error.plugin.js';
import healthRoutes from './routes/health.routes.js';
import leaderProposalsRoutes from './routes/leader-proposals.routes.js';
import leaderCapacityRoutes from './routes/leader-capacity.routes.js';
import leaderConflitsRoutes from './routes/leader-conflits.routes.js';
import leaderStatsRoutes from './routes/leader-stats.routes.js';
import leadersRoutes from './routes/leaders.routes.js';

// ❌ Supprimer : import jwtPlugin from '@fastify/jwt';
// ❌ Supprimer : await app.register(jwtPlugin, { secret: ... });

const config = loadConfig();

export const logger = pino({
  level: config.LOG_LEVEL,
  base: { service: config.SERVICE_NAME },
});

export async function buildApp() {
  const app = Fastify({ logger });

  await app.register(sensible);
  await app.register(cors, { origin: false });
  await app.register(helmet);

  await app.register(correlationPlugin);
  await app.register(authPlugin);      // ← gère désormais tout le JWT
  await app.register(errorPlugin);

  await app.register(healthRoutes);
  await app.register(leaderProposalsRoutes);
  await app.register(leaderCapacityRoutes);
  await app.register(leaderConflitsRoutes);
  await app.register(leaderStatsRoutes);
  await app.register(leadersRoutes);

  return app;
}