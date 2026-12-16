import fp from 'fastify-plugin';
import { ZodError } from 'zod';
import { CoherenceError } from '../domain/parameters/parameter.service.js';
const plugin = async (app) => {
    app.setErrorHandler((err, req, reply) => {
        req.log.error({ err }, 'Erreur requête');
        if (err instanceof ZodError) {
            return reply.status(400).send({
                error: 'VALIDATION_ERROR',
                details: err.flatten(),
                requestId: req.correlationId,
            });
        }
        if (err instanceof CoherenceError) {
            return reply.status(422).send({
                error: 'PARAMETER_COHERENCE_VIOLATED',
                reason: err.detail.reason,
                minRequired: err.detail.minRequired,
                actual: err.detail.actual,
                formula: err.detail.formula,
                requestId: req.correlationId,
            });
        }
        const status = err.statusCode ?? 500;
        return reply.status(status).send({
            error: err.code ?? 'INTERNAL_ERROR',
            message: status >= 500 ? 'Erreur interne' : err.message,
            requestId: req.correlationId,
        });
    });
};
export default fp(plugin, { name: 'error' });
//# sourceMappingURL=error.plugin.js.map