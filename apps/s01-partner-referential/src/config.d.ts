import { z } from 'zod';
import 'dotenv/config';
declare const EnvSchema: z.ZodObject<{
    NODE_ENV: z.ZodDefault<z.ZodEnum<["development", "test", "production"]>>;
    PORT: z.ZodDefault<z.ZodNumber>;
    SERVICE_NAME: z.ZodDefault<z.ZodString>;
    LOG_LEVEL: z.ZodDefault<z.ZodString>;
    DATABASE_URL: z.ZodString;
    AMQP_URL: z.ZodString;
    AMQP_EXCHANGE: z.ZodDefault<z.ZodString>;
    JWKS_URI: z.ZodString;
    JWT_ISSUER: z.ZodString;
    JWT_AUDIENCE: z.ZodString;
    OTEL_EXPORTER_OTLP_ENDPOINT: z.ZodOptional<z.ZodString>;
    OTEL_SERVICE_NAME: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    NODE_ENV: "development" | "test" | "production";
    PORT: number;
    SERVICE_NAME: string;
    LOG_LEVEL: string;
    DATABASE_URL: string;
    AMQP_URL: string;
    AMQP_EXCHANGE: string;
    JWKS_URI: string;
    JWT_ISSUER: string;
    JWT_AUDIENCE: string;
    OTEL_EXPORTER_OTLP_ENDPOINT?: string | undefined;
    OTEL_SERVICE_NAME?: string | undefined;
}, {
    DATABASE_URL: string;
    AMQP_URL: string;
    JWKS_URI: string;
    JWT_ISSUER: string;
    JWT_AUDIENCE: string;
    NODE_ENV?: "development" | "test" | "production" | undefined;
    PORT?: number | undefined;
    SERVICE_NAME?: string | undefined;
    LOG_LEVEL?: string | undefined;
    AMQP_EXCHANGE?: string | undefined;
    OTEL_EXPORTER_OTLP_ENDPOINT?: string | undefined;
    OTEL_SERVICE_NAME?: string | undefined;
}>;
export type AppConfig = z.infer<typeof EnvSchema>;
export declare function loadConfig(env?: NodeJS.ProcessEnv): AppConfig;
export {};
//# sourceMappingURL=config.d.ts.map