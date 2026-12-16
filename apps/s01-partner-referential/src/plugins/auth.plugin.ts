// apps/s01-partner-referential/src/plugins/auth.plugin.ts
import fp from 'fastify-plugin';
import { JwksClient } from 'jwks-rsa';
/* import {
  decode as jwtDecode,
  verify as jwtVerify,
  type JwtPayload,
} from 'jsonwebtoken';
 */
import jwtPkg from 'jsonwebtoken';
import type { JwtPayload } from 'jsonwebtoken';

const { decode: jwtDecode, verify: jwtVerify } = jwtPkg;

import { loadConfig } from '../config.js';
import type { FastifyPluginAsync, FastifyRequest } from 'fastify';

const config = loadConfig();

const plugin: FastifyPluginAsync = async (app) => {
  const jwks = new JwksClient({ jwksUri: config.JWKS_URI, cache: true });

  async function getPublicKey(kid: string): Promise<string> {
    return new Promise((resolve, reject) => {
      jwks.getSigningKey(kid, (err, key) => {
        if (err) return reject(err);
        resolve(key!.getPublicKey());
      });
    });
  }

  app.decorate('authenticate', async (req: FastifyRequest) => {
    const auth = req.headers['authorization'];
    if (!auth?.startsWith('Bearer ')) {
      throw app.httpErrors.unauthorized('Token manquant');
    }
    const token = auth.slice(7);

    const decoded = jwtDecode(token, { complete: true });
    const kid = decoded?.header.kid;
    if (typeof kid !== 'string') {
      throw app.httpErrors.unauthorized('kid manquant');
    }

    const publicKey = await getPublicKey(kid);

    let payload: JwtPayload;
    try {
      payload = jwtVerify(token, publicKey, {
        issuer: config.JWT_ISSUER,
        audience: config.JWT_AUDIENCE,
      }) as JwtPayload;
    } catch (err) {
      req.log.warn({ err }, 'Token invalide');
      throw app.httpErrors.unauthorized('Token invalide');
    }

    const user: FastifyRequest['user'] = { sub: payload.sub ?? '' };
    const realmAccess = (payload as JwtPayload & {
      realm_access?: { roles?: string[] };
    }).realm_access;
    if (realmAccess !== undefined) user.realm_access = realmAccess;
    const partnerId = (payload as JwtPayload & { partner_id?: string }).partner_id;
    if (partnerId !== undefined) user.partner_id = partnerId;

    req.user = user;
  });

  app.decorate(
    'requireRole',
    (roles: string[]) => async (req: FastifyRequest) => {
      if (!req.user) throw app.httpErrors.unauthorized('Non authentifié');
      const userRoles = req.user.realm_access?.roles ?? [];
      if (!userRoles.some((r) => roles.includes(r))) {
        throw app.httpErrors.forbidden('Rôle insuffisant');
      }
    },
  );
};

export default fp(plugin, { name: 'auth' });