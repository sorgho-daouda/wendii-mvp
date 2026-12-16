import { z } from 'zod';
export declare const ParameterScopeSchema: z.ZodObject<{
    code: z.ZodString;
    branch: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    code: string;
    branch?: string | null | undefined;
}, {
    code: string;
    branch?: string | null | undefined;
}>;
export declare const SetParameterSchema: z.ZodObject<{
    code: z.ZodString;
    branch: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    value: z.ZodUnknown;
    createdBy: z.ZodString;
}, "strip", z.ZodTypeAny, {
    code: string;
    createdBy: string;
    value?: unknown;
    branch?: string | null | undefined;
}, {
    code: string;
    createdBy: string;
    value?: unknown;
    branch?: string | null | undefined;
}>;
export declare const ValidateParameterSetSchema: z.ZodObject<{
    branch: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    values: z.ZodRecord<z.ZodString, z.ZodUnknown>;
    actor: z.ZodString;
}, "strip", z.ZodTypeAny, {
    values: Record<string, unknown>;
    actor: string;
    branch?: string | null | undefined;
}, {
    values: Record<string, unknown>;
    actor: string;
    branch?: string | null | undefined;
}>;
export type SetParameterInput = z.infer<typeof SetParameterSchema>;
export type ValidateParameterSetInput = z.infer<typeof ValidateParameterSetSchema>;
/** Codes de délais mobilisés par RG-31. */
export declare const DELAY_CODES: readonly ["DELAI_REPONSE_LEADERSHIP", "DELAI_REPONSE_FAST_TRACK", "DELAI_COTATION_LEADER", "DELAI_COTATION_DIRECTE", "DELAI_SCENARIOS", "FENETRE_EGALITE_LEADERSHIP", "NB_VAGUES_LEADERSHIP"];
export type DelayCode = (typeof DELAY_CODES)[number];
//# sourceMappingURL=parameter.types.d.ts.map