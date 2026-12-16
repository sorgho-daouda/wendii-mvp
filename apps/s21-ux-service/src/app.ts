import Fastify from 'fastify';
import sensible from '@fastify/sensible';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import pino from 'pino';
import { loadConfig } from './config.js';
import correlationPlugin from './plugins/correlation.plugin.js';
import authPlugin from './plugins/auth.plugin.js';
import errorPlugin from './plugins/error.plugin.js';
import routes from './routes/index.js';

const config = loadConfig();

export const logger = pino({
  level: config.LOG_LEVEL,
  base: { service: config.SERVICE_NAME },
});

export async function buildApp() {
  const app = Fastify({ logger });

  await app.register(sensible);
  await app.register(cors, {
    origin: (origin, cb) => {
      // En dev, autorise le portail localhost:3000 ; en prod, domaine S22
      const allowed = ['http://localhost:3000', 'https://hub.wendii.local'];
      if (!origin || allowed.includes(origin)) return cb(null, true);
      cb(new Error('Origine non autorisée'), false);
    },
    credentials: true,
  });
  await app.register(helmet, { contentSecurityPolicy: false });
  await app.register(correlationPlugin);
  await app.register(authPlugin);
  await app.register(errorPlugin);

  await app.register(routes);

  return app;
}