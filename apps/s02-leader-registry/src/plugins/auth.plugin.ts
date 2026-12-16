// apps/s02-leader-registry/src/plugins/auth.plugin.ts
import fp from 'fastify-plugin';
import { JwksClient } from 'jwks-rsa';
import {
  decode as jwtDecode,
  verify as jwtVerify,
  type JwtPayload,
} from 'jsonwebtoken';
import { loadConfig } from '../config.js';
import type { FastifyPluginAsync, FastifyRequest } from 'fastify';

const config = loadConfig();

const plugin: FastifyPluginAsync = async (app) => {
  const jwks = new JwksClient({ jwksUri: config.JWKS_URI, cache: true });

  // Récupère la clé publique correspondant au `kid` du token.
  async function getPublicKey(kid: string): Promise<string> {
    return new Promise((resolve, reject) => {
      jwks.getSigningKey(kid, (err, key) => {
        if (err) return reject(err);
        resolve(key!.getPublicKey());
      });
    });
  }

  app.decorate('authenticate', async (req: FastifyRequest) => {
    // 1. Extraire le token du header Authorization
    const auth = req.headers['authorization'];
    if (!auth?.startsWith('Bearer ')) {
      throw app.httpErrors.unauthorized('Token manquant');
    }
    const token = auth.slice(7);

    // 2. Décoder le header pour récupérer le `kid`
    const decoded = jwtDecode(token, { complete: true });
    const kid = decoded?.header.kid;
    if (typeof kid !== 'string') {
      throw app.httpErrors.unauthorized('kid manquant dans le token');
    }

    // 3. Récupérer la clé publique via JWKS
    const publicKey = await getPublicKey(kid);

    // 4. Vérifier le token (issuer/audience typés correctement via @types/jsonwebtoken)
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

    // 5. Injecter l'utilisateur typé dans req.user
    req.user = {
      sub: payload.sub ?? '',
      realm_access: (payload as JwtPayload & { realm_access?: { roles?: string[] } }).realm_access,
      partner_id: (payload as JwtPayload & { partner_id?: string }).partner_id,
    };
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