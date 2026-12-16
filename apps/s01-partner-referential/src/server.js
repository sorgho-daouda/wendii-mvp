import { buildApp, logger } from './app.js';
import { loadConfig } from './config.js';
import { startOutboxRelay, closeEventBus } from './infra/eventBus.js';
import { prisma } from './infra/prisma.js';
import { startTelemetry } from './infra/telemetry.js';
async function main() {
    const config = loadConfig();
    const telemetry = startTelemetry();
    const app = await buildApp();
    const relay = startOutboxRelay();
    const shutdown = async (signal) => {
        logger.info({ signal }, 'Arrêt du service');
        clearInterval(relay);
        await app.close();
        await closeEventBus();
        await prisma.$disconnect();
        if (telemetry)
            await telemetry.shutdown();
        process.exit(0);
    };
    process.on('SIGTERM', () => void shutdown('SIGTERM'));
    process.on('SIGINT', () => void shutdown('SIGINT'));
    // await app.listen({ port: config.PORT, host: '0.0.0.0' });
    await app.listen({ port: config.PORT, host: '127.0.0.1' });
    logger.info({ port: config.PORT }, 'S01 partner-referential démarré');
}
main().catch((err) => {
    logger.error({ err }, 'Échec démarrage');
    process.exit(1);
});
//# sourceMappingURL=server.js.map