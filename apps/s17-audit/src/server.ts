import { buildApp, logger } from './app.js';
import { loadConfig } from './config.js';
import { startConsumer, stopConsumer } from './infra/consumer.js';
import { registerConsumers } from './consumers/index.js';
import { prisma } from './infra/prisma.js';
import { startTelemetry } from './infra/telemetry.js';

async function main() {
  const config = loadConfig();
  const telemetry = startTelemetry();

  const app = await buildApp();

  registerConsumers();
  await startConsumer();

  const shutdown = async (signal: string) => {
    logger.info({ signal }, 'Arrêt du service');
    await stopConsumer();
    await app.close();
    await prisma.$disconnect();
    if (telemetry) await telemetry.shutdown();
    process.exit(0);
  };

  process.on('SIGTERM', () => void shutdown('SIGTERM'));
  process.on('SIGINT', () => void shutdown('SIGINT'));

  await app.listen({ port: config.PORT, host: '0.0.0.0' });
  logger.info({ port: config.PORT }, 'S17 audit-service démarré');
}

main().catch((err) => {
  logger.error({ err }, 'Échec démarrage');
  process.exit(1);
});