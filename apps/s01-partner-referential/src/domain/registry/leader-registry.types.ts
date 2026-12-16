import { z } from 'zod';

export const DesignateLeaderSchema = z.object({
  partnerId: z.string().uuid(),
  branch: z.string().min(1),
  category: z.string().min(1),
  designatedBy: z.string().min(1),
});

export type DesignateLeaderInput = z.infer<typeof DesignateLeaderSchema>;