import type { FastifyPluginAsync } from 'fastify';
declare module 'fastify' {
    interface FastifyRequest {
        correlationId: string;
    }
}
declare const _default: FastifyPluginAsync;
export default _default;
//# sourceMappingURL=correlation.plugin.d.ts.map