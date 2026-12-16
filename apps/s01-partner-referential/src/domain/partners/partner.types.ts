import { z } from 'zod';

export const PartnerTypeEnum = z.enum(['ASSUREUR', 'REASSUREUR', 'APPORTEUR']);

export const CreatePartnerSchema = z.object({
  code: z.string().min(1),
  name: z.string().min(1),
  type: PartnerTypeEnum,
  groupId: z.string().optional(),
  isApporteur: z.boolean().default(false),
});

export const CreateAppetiteSchema = z.object({
  partnerId: z.string().uuid(),
  branch: z.string().min(1),
  category: z.string().min(1),
  guarantee: z.string().min(1),
  retention: z.string(),         // Decimal sérialisé
  treatyCapacity: z.string(),
});

export type CreatePartnerInput = z.infer<typeof CreatePartnerSchema>;
export type CreateAppetiteInput = z.infer<typeof CreateAppetiteSchema>;