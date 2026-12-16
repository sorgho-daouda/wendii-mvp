import 'fastify';

declare module 'fastify' {
  interface FastifyRequest {
    user?: {
      sub: string;
      realm_access?: { roles?: string[] } | undefined;
      partner_id?: string | undefined;
    };
    rawToken?: string;
  }

  interface FastifyInstance {
    authenticate: (req: FastifyRequest) => Promise<void>;
    requireRole: (roles: string[]) => (req: FastifyRequest) => Promise<void>;
    authenticateWebhook: (req: FastifyRequest) => Promise<void>;
  }
}