// apps/s01-partner-referential/src/types/fastify.d.ts
import 'fastify';

declare module 'fastify' {
  interface FastifyRequest {
    user?: {
      sub: string;
      realm_access?: { roles?: string[] } | undefined;
      partner_id?: string | undefined;
    };
  }

  interface FastifyInstance {
    authenticate: (req: FastifyRequest) => Promise<void>;
    requireRole: (roles: string[]) => (req: FastifyRequest) => Promise<void>;
  }
}