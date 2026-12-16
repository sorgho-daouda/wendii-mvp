import 'fastify';

declare module 'fastify' {
  interface FastifyRequest {
    user?: {
      sub: string;
      realm_access?: { roles?: string[] };
      partner_id?: string;
    };
  }

  interface FastifyInstance {
    authenticate: (req: FastifyRequest) => Promise<void>;
    requireRole: (roles: string[]) => (req: FastifyRequest) => Promise<void>;
  }
}