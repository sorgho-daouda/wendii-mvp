import { z } from 'zod';

const DecimalString = z
  .string()
  .regex(/^\d+(\.\d{1,2})?$/, 'Montant décimal attendu (ex: "1500000.00")');

export const CreateChannelSchema = z.object({
  partnerId: z.string().min(1),
  channelType: z.enum(['API', 'EDI', 'PORTAL', 'MANUAL']),
  endpoint: z.string().url().optional(),
  vaultPath: z.string().min(1),
  active: z.boolean().optional(),
});
export type CreateChannelBody = z.infer<typeof CreateChannelSchema>;

export const ListChannelsQuerySchema = z.object({
  partnerId: z.string().optional(),
  active: z.coerce.boolean().optional(),
});

export const UpdateChannelBodySchema = z.object({
  active: z.boolean(),
});

export const DispatchSchema = z.object({
  proposalId: z.string().min(1),
  dossierId: z.string().min(1),
  partnerId: z.string().min(1),
  kind: z.enum(['LEADER_PROPOSAL', 'DIRECT_QUOTATION']),
  branch: z.string().min(1),
  category: z.string().min(1),
  scenarioType: z.string().min(1),
  summary: z.record(z.string(), z.unknown()),
  deadline: z.string().datetime(),
});
export type DispatchBody = z.infer<typeof DispatchSchema>;

export const WebhookQuotationSchema = z.object({
  partnerId: z.string().min(1),
  dispatchId: z.string().uuid().optional(),
  dossierId: z.string().min(1),
  scenarioId: z.string().optional(),
  proposalId: z.string().optional(),
  externalRef: z.string().optional(),
  kind: z.enum(['ACCEPTANCE', 'QUOTATION', 'DECLINE']),
  payload: z.record(z.string(), z.unknown()),
  prime: DecimalString.optional(),
  currency: z.string().length(3).optional(),
});
export type WebhookQuotationBody = z.infer<typeof WebhookQuotationSchema>;

export const ManualQuotationSchema = WebhookQuotationSchema;
export type ManualQuotationBody = z.infer<typeof ManualQuotationSchema>;