import Fastify from 'fastify';
import pino from 'pino';
export declare const logger: pino.Logger<never, boolean>;
export declare function buildApp(): Promise<Fastify.FastifyInstance<import("http").Server<typeof import("http").IncomingMessage, typeof import("http").ServerResponse>, import("http").IncomingMessage, import("http").ServerResponse<import("http").IncomingMessage>, pino.Logger<never, boolean>, Fastify.FastifyTypeProviderDefault>>;
//# sourceMappingURL=app.d.ts.map