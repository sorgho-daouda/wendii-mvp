// apps/s01-partner-referential/src/domain/coherence.ts
import type { DelayParams, CoherenceResult } from './types.js';

export function minimumScenariosDelay(v: DelayParams): number {
  return (
    v.DELAI_REPONSE_LEADERSHIP * v.NB_VAGUES_LEADERSHIP +
    v.FENETRE_EGALITE_LEADERSHIP +
    v.DELAI_COTATION_LEADER
  );
}

export function checkCoherence(v: DelayParams): CoherenceResult {
  const positiveKeys: (keyof DelayParams)[] = [
    'DELAI_REPONSE_LEADERSHIP',
    'DELAI_COTATION_LEADER',
    'DELAI_COTATION_DIRECTE',
    'DELAI_SCENARIOS',
    'NB_VAGUES_LEADERSHIP',
  ];
  for (const k of positiveKeys) {
    if (v[k] <= 0) return { valid: false, reason: `${k} doit être strictement positif` };
  }
  if (v.FENETRE_EGALITE_LEADERSHIP < 0) {
    return { valid: false, reason: 'FENETRE_EGALITE_LEADERSHIP doit être ≥ 0' };
  }
  const min = minimumScenariosDelay(v);
  if (v.DELAI_SCENARIOS < min) {
    return {
      valid: false,
      reason: `DELAI_SCENARIOS (${v.DELAI_SCENARIOS}) < minimum requis (${min})`,
      minRequired: min,
      actual: v.DELAI_SCENARIOS,
      formula:
        'DELAI_REPONSE_LEADERSHIP × NB_VAGUES_LEADERSHIP + FENETRE_EGALITE_LEADERSHIP + DELAI_COTATION_LEADER',
    };
  }
  return { valid: true, minRequired: min, actual: v.DELAI_SCENARIOS };
}