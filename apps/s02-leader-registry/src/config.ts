// apps/s02-leader-registry/src/config.ts
import { z } from 'zod';

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3002),
  SERVICE_NAME: z.string().default('s02-leader-registry'),
  LOG_LEVEL: z.string().default('info'),
  DATABASE_URL: z.string().url(),
  AMQP_URL: z.string().url(),
  AMQP_EXCHANGE: z.string().default('wendii.events'),
  S01_BASE_URL: z.string().url().default('http://s01-partner-referential:3001'),
  JWKS_URI: z.string().url(),
  JWT_ISSUER: z.string().url(),
  JWT_AUDIENCE: z.string(),
  OTEL_EXPORTER_OTLP_ENDPOINT: z.string().url().optional(),
  OTEL_SERVICE_NAME: z.string().optional(),
});

export type AppConfig = z.infer<typeof EnvSchema>;

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const parsed = EnvSchema.safeParse(env);
  if (!parsed.success) {
    // eslint-disable-next-line no-console
    console.error('Configuration invalide:', parsed.error.flatten().fieldErrors);
    process.exit(1);
  }
  return parsed.data;
}