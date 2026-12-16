export interface AcceptanceResult {
  status: 'RECEIVED' | 'REJECTED';
  acceptanceId: string;
}

export interface DelayParams {
  DELAI_REPONSE_LEADERSHIP: number;
  DELAI_COTATION_LEADER: number;
  DELAI_SCENARIOS: number;
  FENETRE_EGALITE_LEADERSHIP: number;
  NB_VAGUES_LEADERSHIP: number;
}

export interface CoherenceResult {
  valid: boolean;
  reason?: string;
  minRequired?: number;
  actual?: number;
}