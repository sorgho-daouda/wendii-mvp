import { describe, it, expect } from 'vitest';
import { checkCoherence, minimumScenariosDelay } from '../src/domain/parameters/coherence.js';
const base = {
    DELAI_REPONSE_LEADERSHIP: 1440, // 1 jour
    DELAI_REPONSE_FAST_TRACK: 120, // 2 h
    DELAI_COTATION_LEADER: 4320, // 3 jours
    DELAI_COTATION_DIRECTE: 4320,
    DELAI_SCENARIOS: 7200, // 5 jours
    FENETRE_EGALITE_LEADERSHIP: 15,
    NB_VAGUES_LEADERSHIP: 2,
};
describe('RG-31 cohérence des délais', () => {
    it('accepte un budget conforme (5 jours ≥ 2×1j + 15min + 3j)', () => {
        const min = minimumScenariosDelay(base);
        expect(min).toBe(2 * 1440 + 15 + 4320); // 7215
        // base.DELAI_SCENARIOS = 7200 < 7215 → incohérent ; on corrige
        const ok = checkCoherence({ ...base, DELAI_SCENARIOS: 7215 });
        expect(ok.valid).toBe(true);
    });
    it('refuse un DELAI_SCENARIOS insuffisant', () => {
        const r = checkCoherence(base);
        expect(r.valid).toBe(false);
        expect(r.minRequired).toBe(7215);
        expect(r.reason).toContain('DELAI_SCENARIOS');
    });
    it('refuse une fenêtre négative', () => {
        const r = checkCoherence({ ...base, FENETRE_EGALITE_LEADERSHIP: -1 });
        expect(r.valid).toBe(false);
    });
    it('refuse un nombre de vagues nul', () => {
        const r = checkCoherence({ ...base, NB_VAGUES_LEADERSHIP: 0 });
        expect(r.valid).toBe(false);
    });
    it('accepte une fenêtre nulle (mode strict)', () => {
        const r = checkCoherence({
            ...base,
            FENETRE_EGALITE_LEADERSHIP: 0,
            DELAI_SCENARIOS: 2 * 1440 + 4320,
        });
        expect(r.valid).toBe(true);
    });
});
//# sourceMappingURL=coherence.test.js.map