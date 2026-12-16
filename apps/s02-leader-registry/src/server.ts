// apps/s02-leader-registry/src/server.ts (extrait)
import { buildApp, logger } from './app.js';
import { loadConfig } from './config.js';
import { startOutboxRelay, closeEventBus } from './infra/eventBus.js';
import { startConsumer, stopConsumer } from './infra/consumer.js';
import { registerConsumers } from './consumers/index.js';
import { prisma } from './infra/prisma.js';
import { startTelemetry } from './infra/telemetry.js';

async function main() {
  const config = loadConfig();
  const telemetry = startTelemetry();

  const app = await buildApp();
  const relay = startOutboxRelay();

  // Nouveautés : consommateurs
  registerConsumers();
  await startConsumer();

  const shutdown = async (signal: string) => {
    logger.info({ signal }, 'Arrêt du service');
    clearInterval(relay);
    await stopConsumer();
    await app.close();
    await closeEventBus();
    await prisma.$disconnect();
    if (telemetry) await telemetry.shutdown();
    process.exit(0);
  };

  process.on('SIGTERM', () => void shutdown('SIGTERM'));
  process.on('SIGINT', () => void shutdown('SIGINT'));

  await app.listen({ port: config.PORT, host: '0.0.0.0' });
  logger.info({ port: config.PORT }, 'S02 leader-registry démarré');
}

main().catch((err) => {
  logger.error({ err }, 'Échec démarrage');
  process.exit(1);
});