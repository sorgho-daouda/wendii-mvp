import { prisma } from '../../infra/prisma.js';
import { appendOutbox } from '../../infra/outbox.js';
import { randomUUID } from 'node:crypto';
export async function startReviewCampaign(code, createdBy) {
    return prisma.$transaction(async (tx) => {
        const campaign = await tx.reviewCampaign.create({
            data: { code, status: 'OPEN', scheduledAt: new Date(), createdBy },
        });
        await appendOutbox(tx, {
            type: 'parameter.review.started',
            subject: campaign.code,
            data: { campaignId: campaign.id, code },
        });
        return campaign;
    });
}
export async function completeReviewCampaign(campaignId, decidedBy) {
    return prisma.$transaction(async (tx) => {
        const campaign = await tx.reviewCampaign.update({
            where: { id: campaignId },
            data: { status: 'COMPLETED', completedAt: new Date() },
        });
        await appendOutbox(tx, {
            type: 'parameter.review.completed',
            subject: campaign.code,
            data: { campaignId: campaign.id, decidedBy },
        });
        return campaign;
    });
}
export async function recordReviewDecision(campaignId, parameterCode, branch, decision, decidedBy) {
    return prisma.reviewItem.create({
        data: {
            id: randomUUID(),
            campaignId,
            parameterCode,
            branch,
            decision,
            decidedBy,
            decidedAt: new Date(),
        },
    });
}
//# sourceMappingURL=review.service.js.map