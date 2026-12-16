export function minimumScenariosDelay(v) {
    return (v.DELAI_REPONSE_LEADERSHIP * v.NB_VAGUES_LEADERSHIP +
        v.FENETRE_EGALITE_LEADERSHIP +
        v.DELAI_COTATION_LEADER);
}
export function checkCoherence(values) {
    // Sanity : valeurs positives (fenêtre peut être 0 en mode strict)
    const positive = [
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
            formula: 'DELAI_REPONSE_LEADERSHIP × NB_VAGUES_LEADERSHIP + FENETRE_EGALITE_LEADERSHIP + DELAI_COTATION_LEADER',
        };
    }
    return { valid: true, minRequired: min, actual: values.DELAI_SCENARIOS };
}
//# sourceMappingURL=coherence.js.map