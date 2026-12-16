import type { FastifyPluginAsync } from 'fastify';
import { prisma } from '../infra/prisma.js';
import { loadConfig } from '../config.js';

const config = loadConfig();

async function ping(url: string): Promise<{ ok: boolean; status: number }> {
  try {
    const res = await fetch(`${url}/health`, { signal: AbortSignal.timeout(2_000) });
    return { ok: res.ok, status: res.status };
  } catch {
    return { ok: false, status: 0 };
  }
}

const routes: FastifyPluginAsync = async (app) => {
  app.get('/health', async () => ({ status: 'ok' }));

  app.get('/ready', async (_req, reply) => {
    try {
      await prisma.$queryRaw`SELECT 1`;
      return { status: 'ready' };
    } catch {
      return reply.status(503).send({ status: 'not-ready' });
    }
  });

  // BFF health : agrège les dépendances (dashboard S21)
  app.get('/bff/health', async () => {
    const [s01, s02, s03] = await Promise.all([
      ping(config.S01_BASE_URL),
      ping(config.S02_BASE_URL),
      ping(config.S03_BASE_URL),
    ]);
    const allOk = s01.ok && s02.ok && s03.ok;
    return {
      status: allOk ? 'ok' : 'degraded',
      upstream: { s01, s02, s03 },
    };
  });
};

export default routes;