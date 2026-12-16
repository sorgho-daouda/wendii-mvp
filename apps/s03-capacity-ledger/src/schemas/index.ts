import { z } from 'zod';

const DecimalString = z
  .string()
  .regex(/^\d+(\.\d{1,2})?$/, 'Montant décimal attendu (ex: "1500000.00")');

export const ReserveSchema = z.object({
  dossierId: z.string().min(1),
  scenarioId: z.string().min(1),
  partnerId: z.string().min(1),
  branch: z.string().min(1),
  amount: DecimalString,
});
export type ReserveBody = z.infer<typeof ReserveSchema>;

export const ReleaseSchema = z.object({
  reason: z.enum([
    'EXPIRED',
    'WITHDRAWN',
    'SCENARIO_DISCARDED',
    'POLICY_ISSUED',
    'USER_CANCELLED',
  ]),
});
export type ReleaseBody = z.infer<typeof ReleaseSchema>;

export const DossierReleaseSchema = z.object({
  reason: z.enum([
    'EXPIRED',
    'WITHDRAWN',
    'SCENARIO_DISCARDED',
    'POLICY_ISSUED',
    'USER_CANCELLED',
  ]),
});