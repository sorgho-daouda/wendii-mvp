export declare function startReviewCampaign(code: string, createdBy: string): Promise<any>;
export declare function completeReviewCampaign(campaignId: string, decidedBy: string): Promise<any>;
export declare function recordReviewDecision(campaignId: string, parameterCode: string, branch: string | null, decision: 'KEPT' | 'CHANGED', decidedBy: string): Promise<any>;
//# sourceMappingURL=review.service.d.ts.map