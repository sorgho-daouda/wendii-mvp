import fp from 'fastify-plugin';
import { randomUUID } from 'node:crypto';
const plugin = async (app) => {
    app.decorateRequest('correlationId', '');
    app.addHook('onRequest', async (req, reply) => {
        const id = req.headers['x-request-id']
            ?? req.headers['x-correlation-id']
            ?? randomUUID();
        req.correlationId = id;
        reply.header('x-request-id', id);
    });
};
export default fp(plugin, { name: 'correlation' });
//# sourceMappingURL=correlation.plugin.js.map