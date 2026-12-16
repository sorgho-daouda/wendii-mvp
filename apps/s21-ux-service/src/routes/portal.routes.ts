import type { FastifyPluginAsync } from 'fastify';
import { z } from 'zod';
import { resolvePortalUser } from '../domain/portal-user.service.js';
import {
  listPreferences,
  setPreference,
} from '../domain/preference.service.js';
import { SetPreferenceSchema } from '../schemas/index.js';

const routes: FastifyPluginAsync = async (app) => {
  // Profil utilisateur courant (crée le miroir local si absent)
  app.get(
    '/bff/me',
    { preHandler: [app.authenticate] },
    async (req) => {
      const claims = {
        sub: req.user!.sub,
        email: req.user!.email,
        realm_access: req.user!.realm_access,
        partner_id: req.user!.partner_id,
      };
      const user = await resolvePortalUser(claims);
      return {
        id: user.id,
        keycloakSub: user.keycloakSub,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
        partnerId: user.partnerId,
        lastLoginAt: user.lastLoginAt,
      };
    },
  );

  // Liste des préférences
  app.get(
    '/bff/preferences',
    { preHandler: [app.authenticate] },
    async (req) => {
      const user = await resolvePortalUser({
        sub: req.user!.sub,
        email: req.user!.email,
        realm_access: req.user!.realm_access,
        partner_id: req.user!.partner_id,
      });
      return listPreferences(user.id);
    },
  );

  // Pose une préférence
  app.put(
    '/bff/preferences',
    { preHandler: [app.authenticate] },
    async (req, reply) => {
      const body = SetPreferenceSchema.parse(req.body);
      const user = await resolvePortalUser({
        sub: req.user!.sub,
        email: req.user!.email,
        realm_access: req.user!.realm_access,
        partner_id: req.user!.partner_id,
      });
      const pref = await setPreference(user.id, body.key, body.value);
      return reply.send(pref);
    },
  );
};

export default routes;