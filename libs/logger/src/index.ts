// libs/logger/src/index.ts
import pino from 'pino';

export const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  formatters: {
    level: (label) => ({ level: label }),
  },
  base: { service: process.env.SERVICE_NAME },
  mixin() {
    return { correlationId: this.correlationId };
  },
});