import { completeReviewCampaign, recordReviewDecision, startReviewCampaign, } from '../domain/review/review.service.js';
const routes = async (app) => {
    app.post('/v1/parameters/review', { preHandler: [app.authenticate, app.requireRole(['admin', 'gouvernance'])] }, async (req, reply) => {
        const body = req.body;
        const campaign = await startReviewCampaign(body.code, body.createdBy);
        return reply.status(201).send(campaign);
    });
    app.patch('/v1/parameters/review/:id/complete', { preHandler: [app.authenticate, app.requireRole(['admin', 'gouvernance'])] }, async (req) => {
        const body = req.body;
        return completeReviewCampaign(req.params.id, body.decidedBy);
    });
    app.post('/v1/parameters/review/:id/decisions', { preHandler: [app.authenticate, app.requireRole(['admin', 'gouvernance'])] }, async (req, reply) => {
        const body = req.body;
        const item = await recordReviewDecision(req.params.id, body.parameterCode, body.branch ?? null, body.decision, body.decidedBy);
        return reply.status(201).send(item);
    });
};
export default routes;
//# sourceMappingURL=review.routes.js.map