import { z } from 'zod';

export const ParameterScopeSchema = z.object({
  code: z.string().min(1),
  branch: z.string().nullable().optional(),
});

export const SetParameterSchema = z.object({
  code: z.string().min(1),
  branch: z.string().nullable().optional(),
  value: z.unknown(),
  createdBy: z.string().min(1),
});

export const ValidateParameterSetSchema = z.object({
  branch: z.string().nullable().optional(),
  values: z.record(z.string(), z.unknown()),
  actor: z.string().min(1),
});

export type SetParameterInput = z.infer<typeof SetParameterSchema>;
export type ValidateParameterSetInput = z.infer<typeof ValidateParameterSetSchema>;

/** Codes de délais mobilisés par RG-31. */
export const DELAY_CODES = [
  'DELAI_REPONSE_LEADERSHIP',
  'DELAI_REPONSE_FAST_TRACK',
  'DELAI_COTATION_LEADER',
  'DELAI_COTATION_DIRECTE',
  'DELAI_SCENARIOS',
  'FENETRE_EGALITE_LEADERSHIP',
  'NB_VAGUES_LEADERSHIP',
] as const;

export type DelayCode = (typeof DELAY_CODES)[number];