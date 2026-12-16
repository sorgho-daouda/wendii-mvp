// apps/s02-leader-registry/src/schemas/index.ts
import { z } from 'zod';

// ---- LeaderProposal ----

export const CreateLeaderProposalSchema = z.object({
  dossierId: z.string().min(1),
  branch: z.string().min(1),
  category: z.string().min(1),
  scenarioType: z.enum(['SC-R', 'SC-C', 'SC-M']),
  eligiblePartnerIds: z.array(z.string().min(1)).min(1),
  excludedPartnerIds: z.array(z.string().min(1)).default([]),
  fastTrack: z.boolean().default(false),
});
export type CreateLeaderProposalInput = z.infer<typeof CreateLeaderProposalSchema>;

export const AcceptLeaderProposalSchema = z.object({
  // Optionnel : si absent, on prend req.user.partner_id
  partnerId: z.string().min(1).optional(),
});
export type AcceptLeaderProposalInput = z.infer<typeof AcceptLeaderProposalSchema>;

// ---- LeaderCapacity ----

export const UpdateCapacitySchema = z.object({
  branch: z.string().min(1),
  maxCount: z.number().int().positive(),
});
export type UpdateCapacityInput = z.infer<typeof UpdateCapacitySchema>;

export const ListCapacityQuerySchema = z.object({
  branch: z.string().optional(),
  partnerId: z.string().optional(),
});

// ---- LeaderConflits ----

export const DeclareConflictSchema = z.object({
  partnerId: z.string().min(1),
  usagerId: z.string().min(1),
  type: z.enum(['ENTITY_LINK', 'APPORTEUR', 'DECLARED']),
  severity: z.enum(['BLOCKING', 'WARNING']).default('BLOCKING'),
  description: z.string().optional(),
});
export type DeclareConflictInput = z.infer<typeof DeclareConflictSchema>;

export const SubmitAppealSchema = z.object({
  partnerId: z.string().min(1),
  motivation: z.string().min(1),
});
export type SubmitAppealInput = z.infer<typeof SubmitAppealSchema>;

export const ListConflictsQuerySchema = z.object({
  partnerId: z.string().optional(),
  usagerId: z.string().optional(),
  severity: z.enum(['BLOCKING', 'WARNING']).optional(),
});

// ---- LeaderStats ----

export const LeaderStatsQuerySchema = z.object({
  partner: z.string().optional(),
  branch: z.string().optional(),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
});