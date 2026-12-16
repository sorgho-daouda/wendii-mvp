import type { DelayCode } from './parameter.types.js';

/**
 * RG-31 — Cohérence des délais.
 * DELAI_SCENARIOS doit être au moins égal à :
 *   DELAI_REPONSE_LEADERSHIP × NB_VAGUES_LEADERSHIP
 *   + FENETRE_EGALITE_LEADERSHIP
 *   + DELAI_COTATION_LEADER
 * (SC-D s'exécute en parallèle, donc DELAI_COTATION_DIRECTE n'entre pas
 * dans le budget des scénarios de pool.)
 */
export interface DelayValues {
  DELAI_REPONSE_LEADERSHIP: number; // minutes
  DELAI_REPONSE_FAST_TRACK: number; // minutes
  DELAI_COTATION_LEADER: number;    // minutes
  DELAI_COTATION_DIRECTE: number;   // minutes
  DELAI_SCENARIOS: number;          // minutes
  FENETRE_EGALITE_LEADERSHIP: number; // minutes
  NB_VAGUES_LEADERSHIP: number;     // entier
}

export interface CoherenceResult {
  valid: boolean;
  reason?: string;
  minRequired?: number;
  actual?: number;
  formula?: string;
}

export function minimumScenariosDelay(v: DelayValues): number {
  return (
    v.DELAI_REPONSE_LEADERSHIP * v.NB_VAGUES_LEADERSHIP +
    v.FENETRE_EGALITE_LEADERSHIP +
    v.DELAI_COTATION_LEADER
  );
}

export function checkCoherence(values: DelayValues): CoherenceResult {
  // Sanity : valeurs positives (fenêtre peut être 0 en mode strict)
  const positive: DelayCode[] = [
    'DELAI_REPONSE_LEADERSHIP',
    'DELAI_COTATION_LEADER',
    'DELAI_COTATION_DIRECTE',
    'DELAI_SCENARIOS',
    'NB_VAGUES_LEADERSHIP',
  ];
  for (const code of positive) {
    if (values[code] <= 0) {
      return { valid: false, reason: `${code} doit être strictement positif` };
    }
  }
  if (values.FENETRE_EGALITE_LEADERSHIP < 0) {
    return { valid: false, reason: 'FENETRE_EGALITE_LEADERSHIP doit être ≥ 0' };
  }

  const min = minimumScenariosDelay(values);
  if (values.DELAI_SCENARIOS < min) {
    return {
      valid: false,
      reason: `DELAI_SCENARIOS (${values.DELAI_SCENARIOS} min) < minimum requis (${min} min)`,
      minRequired: min,
      actual: values.DELAI_SCENARIOS,
      formula:
        'DELAI_REPONSE_LEADERSHIP × NB_VAGUES_LEADERSHIP + FENETRE_EGALITE_LEADERSHIP + DELAI_COTATION_LEADER',
    };
  }

  return { valid: true, minRequired: min, actual: values.DELAI_SCENARIOS };
}