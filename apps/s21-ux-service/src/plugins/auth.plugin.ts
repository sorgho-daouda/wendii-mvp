import fp from 'fastify-plugin';
import { JwksClient } from 'jwks-rsa';
import jwtPkg from 'jsonwebtoken';
import type { JwtPayload } from 'jsonwebtoken';
import { loadConfig } from '../config.js';
import type { FastifyPluginAsync, FastifyRequest } from 'fastify';

// jsonwebtoken est CJS : import par défaut puis déstructuration
const { decode: jwtDecode, verify: jwtVerify } = jwtPkg;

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
    if (typeof kid !== 'string') throw app.httpErrors.unauthorized('kid manquant');

    const publicKey = await getPublicKey(kid);

    let payload: JwtPayload & {
      email?: string;
      realm_access?: { roles?: string[] };
      partner_id?: string;
    };
    try {
      payload = jwtVerify(token, publicKey, {
        issuer: config.JWT_ISSUER,
        audience: config.JWT_AUDIENCE,
      }) as typeof payload;
    } catch (err) {
      req.log.warn({ err }, 'Token invalide');
      throw app.httpErrors.unauthorized('Token invalide');
    }

    const user: FastifyRequest['user'] = { sub: payload.sub ?? '' };
    if (payload.email !== undefined) user.email = payload.email;
    if (payload.realm_access !== undefined) user.realm_access = payload.realm_access;
    if (payload.partner_id !== undefined) user.partner_id = payload.partner_id;

    req.user = user;
    req.rawToken = token;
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