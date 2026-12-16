import { z } from 'zod';

export const SetPreferenceSchema = z.object({
  key: z.string().min(1).max(64),
  value: z.unknown(),
});
export type SetPreferenceBody = z.infer<typeof SetPreferenceSchema>;

export const ParameterQuerySchema = z.object({
  branch: z.string().optional(),
});

export const LeadersQuerySchema = z.object({
  branch: z.string().min(1),
  category: z.string().min(1),
});

export const LeaderDistributionQuerySchema = z.object({
  branch: z.string().optional(),
  partner: z.string().optional(),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
});