import { checkCoherence } from './coherence.js';
import { type SetParameterInput, type ValidateParameterSetInput } from './parameter.types.js';
export declare class CoherenceError extends Error {
    readonly detail: ReturnType<typeof checkCoherence>;
    constructor(detail: ReturnType<typeof checkCoherence>);
}
/** Récupère le paramètre actif (dernière version) pour un code et une branche. */
export declare function getActiveParameter(code: string, branch?: string | null): Promise<any>;
/** Pose une nouvelle version d'un paramètre (désactive l'ancienne). */
export declare function setParameter(input: SetParameterInput): Promise<any>;
/**
 * Valide un jeu de paramètres de délais pour une branche (RG-31).
 * Persiste le résultat : si incohérent, publie parameter.coherence.violated
 * et lève CoherenceError (la transaction est annulée, l'événement est émis
 * hors transaction via un second appel).
 */
export declare function validateParameterSet(input: ValidateParameterSetInput): Promise<import("./coherence.js").CoherenceResult>;
/** Vérifie la cohérence des délais actifs d'une branche. */
export declare function coherenceCheck(branch: string | null): Promise<import("./coherence.js").CoherenceResult>;
//# sourceMappingURL=parameter.service.d.ts.map