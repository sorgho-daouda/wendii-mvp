import { prisma } from '../infra/prisma.js';
const routes = async (app) => {
    app.get('/health', async () => ({ status: 'ok' }));
    app.get('/ready', async (_req, reply) => {
        try {
            await prisma.$queryRaw `SELECT 1`;
            return { status: 'ready' };
        }
        catch {
            return reply.status(503).send({ status: 'not-ready' });
        }
    });
};
export default routes;
//# sourceMappingURL=health.routes.js.map