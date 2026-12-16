import { z } from 'zod';
export declare const DesignateLeaderSchema: z.ZodObject<{
    partnerId: z.ZodString;
    branch: z.ZodString;
    category: z.ZodString;
    designatedBy: z.ZodString;
}, "strip", z.ZodTypeAny, {
    branch: string;
    partnerId: string;
    category: string;
    designatedBy: string;
}, {
    branch: string;
    partnerId: string;
    category: string;
    designatedBy: string;
}>;
export type DesignateLeaderInput = z.infer<typeof DesignateLeaderSchema>;
//# sourceMappingURL=leader-registry.types.d.ts.map