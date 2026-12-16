import { DesignateLeaderSchema } from '../domain/registry/leader-registry.types.js';
import { designateLeader, listLeaders, } from '../domain/registry/leader-registry.service.js';
const routes = async (app) => {
    app.get('/v1/leaders-registry', { preHandler: [app.authenticate] }, async (req) => listLeaders(req.query.branch, req.query.category));
    app.post('/v1/leaders-registry', { preHandler: [app.authenticate, app.requireRole(['admin', 'gouvernance'])] }, async (req, reply) => {
        const input = DesignateLeaderSchema.parse(req.body);
        const created = await designateLeader(input);
        return reply.status(201).send(created);
    });
};
export default routes;
//# sourceMappingURL=registry.routes.js.map