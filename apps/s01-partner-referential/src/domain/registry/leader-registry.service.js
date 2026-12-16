import { prisma } from '../../infra/prisma.js';
import { appendOutbox } from '../../infra/outbox.js';
export async function designateLeader(input) {
    return prisma.$transaction(async (tx) => {
        const entry = await tx.leaderRegistryEntry.upsert({
            where: {
                partnerId_branch_category: {
                    partnerId: input.partnerId,
                    branch: input.branch,
                    category: input.category,
                },
            },
            update: { active: true, designatedBy: input.designatedBy, designatedAt: new Date() },
            create: {
                partnerId: input.partnerId,
                branch: input.branch,
                category: input.category,
                designatedBy: input.designatedBy,
            },
        });
        await appendOutbox(tx, {
            type: 'leader.registry.updated',
            subject: `${input.partnerId}:${input.branch}:${input.category}`,
            data: { partnerId: input.partnerId, branch: input.branch, category: input.category },
        });
        return entry;
    });
}
export async function listLeaders(branch, category) {
    return prisma.leaderRegistryEntry.findMany({
        where: { branch, category, active: true },
        include: { partner: true },
    });
}
//# sourceMappingURL=leader-registry.service.js.map