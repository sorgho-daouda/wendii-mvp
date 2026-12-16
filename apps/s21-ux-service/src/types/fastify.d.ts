import 'fastify';

declare module 'fastify' {
  interface FastifyRequest {
    user?: {
      sub: string;
      email?: string | undefined;
      realm_access?: { roles?: string[] } | undefined;
      partner_id?: string | undefined;
    };
    rawToken?: string;
  }

  interface FastifyInstance {
    authenticate: (req: FastifyRequest) => Promise<void>;
    requireRole: (roles: string[]) => (req: FastifyRequest) => Promise<void>;
  }
}