import crypto from 'node:crypto';

export interface AcceptanceScore {
  partnerId: string;
  rotationScore: number;
  capacityScore: number;
  qualityScore: number;
}

export interface DrawWeights {
  rotation: number;
  capacite: number;
  qualite: number;
}

export interface DrawResult {
  designatedId: string;
  scores: Record<string, number>;
}

export function weightedDraw(
  acceptances: AcceptanceScore[],
  weights: DrawWeights,
  seed: string,
): DrawResult {
  const scores: Record<string, number> = {};
  for (const a of acceptances) {
    scores[a.partnerId] =
      weights.rotation * a.rotationScore +
      weights.capacite * a.capacityScore +
      weights.qualite * a.qualityScore;
  }

  const totalWeight = Object.values(scores).reduce((s, v) => s + v, 0);
  if (totalWeight <= 0) {
    // Repli déterministe : premier partenaire trié (évite division par zéro)
    const fallback = Object.keys(scores).sort()[0]!;
    return { designatedId: fallback, scores };
  }

  const hash = crypto.createHash('sha256').update(seed).digest('hex');
  const randomValue = parseInt(hash.substring(0, 8), 16) / 0xffffffff;
  const target = randomValue * totalWeight;

  let cumulative = 0;
  for (const [partnerId, score] of Object.entries(scores)) {
    cumulative += score;
    if (cumulative >= target) return { designatedId: partnerId, scores };
  }
  return { designatedId: Object.keys(scores).pop()!, scores };
}