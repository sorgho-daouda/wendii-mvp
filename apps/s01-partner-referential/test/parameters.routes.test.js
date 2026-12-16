import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { buildApp } from '../src/app.js';
// Test d'intégration HTTP léger (sans DB) : routes publiques et validation.
describe('S01 routes', () => {
    let app;
    beforeAll(async () => { app = await buildApp(); });
    afterAll(async () => { await app.close(); });
    it('/health répond ok', async () => {
        const res = await app.inject({ method: 'GET', url: '/health' });
        expect(res.statusCode).toBe(200);
        expect(res.json()).toEqual({ status: 'ok' });
    });
    it('rejette une requête non authentifiée sur /v1/parameters/:code', async () => {
        const res = await app.inject({ method: 'GET', url: '/v1/parameters/FENETRE_EGALITE_LEADERSHIP' });
        expect(res.statusCode).toBe(404);
    });
});
//# sourceMappingURL=parameters.routes.test.js.map