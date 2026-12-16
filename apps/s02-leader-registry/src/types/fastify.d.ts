// apps/s02-leader-registry/src/types/fastify.d.ts
// Déclarations propres à S02 : aucun import de @fastify/jwt,
// donc aucune contamination par ses types internes.

import 'fastify';

declare module 'fastify' {
  interface FastifyRequest {
    user?: {
      sub: string;
      /* realm_access?: { roles?: string[] };
      partner_id?: string; */
      realm_access?: { roles?: string[] } | undefined;
      partner_id?: string | undefined;
    };
  }

  interface FastifyInstance {
    authenticate: (req: FastifyRequest) => Promise<void>;
    requireRole: (roles: string[]) => (req: FastifyRequest) => Promise<void>;
  }
}