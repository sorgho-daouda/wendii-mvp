import { buildApp, logger } from './app.js';
import { loadConfig } from './config.js';
import { startOutboxRelay, closeEventBus } from './infra/eventBus.js';
import { startConsumer, stopConsumer } from './infra/consumer.js';
import { registerConsumers } from './consumers/index.js';
import { prisma } from './infra/prisma.js';
import { startTelemetry } from './infra/telemetry'