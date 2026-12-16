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
    DELAI_REPONSE_LEADERSHIP: number;
    DELAI_REPONSE_FAST_TRACK: number;
    DELAI_COTATION_LEADER: number;
    DELAI_COTATION_DIRECTE: number;
    DELAI_SCENARIOS: number;
    FENETRE_EGALITE_LEADERSHIP: number;
    NB_VAGUES_LEADERSHIP: number;
}
export interface CoherenceResult {
    valid: boolean;
    reason?: string;
    minRequired?: number;
    actual?: number;
    formula?: string;
}
export declare function minimumScenariosDelay(v: DelayValues): number;
export declare function checkCoherence(values: DelayValues): CoherenceResult;
//# sourceMappingURL=coherence.d.ts.map