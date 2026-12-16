// apps/s01-partner-referential/src/domain/types.ts

export interface DelayParams {
  DELAI_REPONSE_LEADERSHIP: number;   // minutes
  DELAI_REPONSE_FAST_TRACK: number;   // minutes
  DELAI_COTATION_LEADER: number;      // minutes
  DELAI_COTATION_DIRECTE: number;     // minutes
  DELAI_SCENARIOS: number;            // minutes
  FENETRE_EGALITE_LEADERSHIP: number; // minutes
  NB_VAGUES_LEADERSHIP: number;       // entier
}

export interface CoherenceResult {
  valid: boolean;
  reason?: string;
  minRequired?: number;
  actual?: number;
  formula?: string;
}