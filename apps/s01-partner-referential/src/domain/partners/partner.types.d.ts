import { z } from 'zod';
export declare const PartnerTypeEnum: z.ZodEnum<["ASSUREUR", "REASSUREUR", "APPORTEUR"]>;
export declare const CreatePartnerSchema: z.ZodObject<{
    code: z.ZodString;
    name: z.ZodString;
    type: z.ZodEnum<["ASSUREUR", "REASSUREUR", "APPORTEUR"]>;
    groupId: z.ZodOptional<z.ZodString>;
    isApporteur: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    code: string;
    type: "ASSUREUR" | "REASSUREUR" | "APPORTEUR";
    name: string;
    isApporteur: boolean;
    groupId?: string | undefined;
}, {
    code: string;
    type: "ASSUREUR" | "REASSUREUR" | "APPORTEUR";
    name: string;
    groupId?: string | undefined;
    isApporteur?: boolean | undefined;
}>;
export declare const CreateAppetiteSchema: z.ZodObject<{
    partnerId: z.ZodString;
    branch: z.ZodString;
    category: z.ZodString;
    guarantee: z.ZodString;
    retention: z.ZodString;
    treatyCapacity: z.ZodString;
}, "strip", z.ZodTypeAny, {
    branch: string;
    partnerId: string;
    category: string;
    guarantee: string;
    retention: string;
    treatyCapacity: string;
}, {
    branch: string;
    partnerId: string;
    category: string;
    guarantee: string;
    retention: string;
    treatyCapacity: string;
}>;
export type CreatePartnerInput = z.infer<typeof CreatePartnerSchema>;
export type CreateAppetiteInput = z.infer<typeof CreateAppetiteSchema>;
//# sourceMappingURL=partner.types.d.ts.map