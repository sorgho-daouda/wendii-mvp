import { z } from 'zod';

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  SERVICE_NAME: z.string().default('s21-ux-service'),
  LOG_LEVEL: z.string().default('info'),
  DATABASE_URL: z.string().url(),
  AMQP_URL: z.string().url(),
  AMQP_EXCHANGE: z.string().default('wendii.events'),
  JWKS_URI: z.string().url(),
  JWT_ISSUER: z.string().url(),
  JWT_AUDIENCE: z.string(),
  S01_BASE_URL: z.string().url().default('http://localhost:3001'),
  S02_BASE_URL: z.string().url().default('http://localhost:3002'),
  S03_BASE_URL: z.string().url().default('http://localhost:3003'),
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