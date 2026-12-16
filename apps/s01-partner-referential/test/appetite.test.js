import { describe, it, expect } from 'vitest';
import Decimal from 'decimal.js';
import { canCarryAlone, computeAutoCapacity } from '../src/domain/partners/appetite.js';
describe('capacité automatique (RG-16)', () => {
    it('CAP_AUTO = rétention + traité', () => {
        expect(computeAutoCapacity('3.0', '1.8').toString()).toBe('4.8');
    });
    it('peut porter seul si CAP_AUTO ≥ SA', () => {
        expect(canCarryAlone(new Decimal('4.8'), new Decimal('4.8'))).toBe(true);
        expect(canCarryAlone(new Decimal('4.8'), new Decimal('6'))).toBe(false);
    });
    it('reste exact en décimal (pas de flottants)', () => {
        expect(computeAutoCapacity('0.1', '0.2').toString()).toBe('0.3');
    });
});
//# sourceMappingURL=appetite.test.js.map