import { z } from 'zod';

export const AuditQuerySchema = z.object({
  eventType: z.string().optional(),
  subject: z.string().optional(),
  correlationId: z.string().optional(),
  actor: z.string().optional(),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
  limit: z.coerce.number().int().positive().max(200).optional(),
  offset: z.coerce.number().int().min(0).optional(),
});

export const ChainVerifyQuerySchema = z.object({
  limit: z.coerce.number().int().positive().max(10000).optional(),
});