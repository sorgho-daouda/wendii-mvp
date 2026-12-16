import type { DelayParams, CoherenceResult } from './types.js';

export function minimumScenariosDelay(v: DelayParams): number {
  return (
    v.DELAI_REPONSE_LEADERSHIP * v.NB_VAGUES_LEADERSHIP +
    v.FENETRE_EGALITE_LEADERSHIP +
    v.DELAI_COTATION_LEADER
  );
}

export function checkCoherence(v: DelayParams): CoherenceResult {
  const min = minimumScenariosDelay(v);
  if (v.DELAI_SCENARIOS < min) {
    return {
      valid: false,
      reason: `DELAI_SCENARIOS (${v.DELAI_SCENARIOS}) < minimum requis (${min})`,
      minRequired: min,
      actual: v.DELAI_SCENARIOS,
    };
  }
  return { valid: true, minRequired: min, actual: v.DELAI_SCENARIOS };
}