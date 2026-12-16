import Fastify from 'fastify';
import jwt from 'jsonwebtoken';
import { JwksClient } from 'jwks-rsa';
import { config } from './config.ts';

const app = Fastify({ logger: { level: config.LOG_LEVEL } });
const jwks = new JwksClient({ jwksUri: config.JWKS_URI, cache: true });

function getKey(kid: string): Promise<string> {
  return new Promise((resolve, reject) => {
    jwks.getSigningKey(kid, (err, key) => {
      if (err || !key) return reject(err ?? new Error('clé introuvable'));
      resolve(key.getPublicKey());
    });
  });
}

app.get('/health', async () => ({ status: 'ok' }));

// Appelé par Nginx via auth_request
app.get('/validate', async (req, reply) => {
  const auth = req.headers['authorization'];
  if (!auth?.startsWith('Bearer ')) {
    return reply.status(401).send({ error: 'MISSING_TOKEN' });
  }
  const token = auth.slice(7);
  try {
    const decoded = jwt.decode(token, { complete: true });
    const kid = (decoded?.header as { kid?: string } | null)?.kid;
    if (!kid) return reply.status(401).send({ error: 'NO_KID' });

    const publicKey = await getKey(kid);
    const issuers = [config.JWT_ISSUER, config.JWT_ISSUER_ALT].filter(Boolean) as string[];

    const payload = jwt.verify(token, publicKey, {
      audience: config.JWT_AUDIENCE,
      issuer: issuers,
    }) as jwt.JwtPayload & {
      sub: string;
      realm_access?: { roles?: string[] };
    };

    const roles = payload.realm_access?.roles ?? [];
    reply.header('X-User-Id', payload.sub);
    reply.header('X-User-Roles', roles.join(','));
    return reply.status(200).send();
  } catch (err) {
    req.log.warn({ err }, 'Token invalide');
    return reply.status(401).send({ error: 'INVALID_TOKEN' });
  }
});

await app.listen({ host: '127.0.0.1', port: config.PORT });