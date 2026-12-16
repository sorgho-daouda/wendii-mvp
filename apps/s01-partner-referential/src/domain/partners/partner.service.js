import { prisma } from '../../infra/prisma.js';
import { appendOutbox } from '../../infra/outbox.js';
import { computeAutoCapacity } from './appetite.js';
export async function createPartner(input) {
    return prisma.$transaction(async (tx) => {
        const partner = await tx.partner.create({
            data: {
                code: input.code,
                name: input.name,
                type: input.type,
                groupId: input.groupId ?? null,
                isApporteur: input.isApporteur,
            },
        });
        await appendOutbox(tx, {
            type: 'partner.created',
            subject: partner.id,
            data: { code: partner.code, type: partner.type },
        });
        return partner;
    });
}
export async function createAppetite(input) {
    const auto = computeAutoCapacity(input.retention, input.treatyCapacity);
    return prisma.$transaction(async (tx) => {
        const appetite = await tx.partnerAppetite.create({
            data: {
                partnerId: input.partnerId,
                branch: input.branch,
                category: input.category,
                guarantee: input.guarantee,
                retention: input.retention,
                treatyCapacity: input.treatyCapacity,
                autoCapacity: auto.toString(),
            },
        });
        await appendOutbox(tx, {
            type: 'partner.appetite.published',
            subject: `${input.partnerId}:${input.branch}:${input.category}:${input.guarantee}`,
            data: { partnerId: input.partnerId, branch: input.branch, category: input.category },
        });
        return appetite;
    });
}
export async function listEligibleForDirect(branch, category, guarantee, sumInsured) {
    const rows = await prisma.partnerAppetite.findMany({
        where: { branch, category, guarantee, active: true },
        include: { partner: true },
    });
    const sum = sumInsured;
    return rows.filter((r) => {
        if (r.partner.status !== 'ACTIVE')
            return false;
        return computeAutoCapacity(r.retention.toString(), r.treatyCapacity.toString()).gte(sum);
    });
}
//# sourceMappingURL=partner.service.js.map