import Decimal from 'decimal.js';
/** CAP_AUTO = rétention + traité automatique (RG-16, R3). */
export function computeAutoCapacity(retention, treaty) {
    return new Decimal(retention).plus(new Decimal(treaty));
}
/**
 * Un assureur est éligible SC-D s'il couvre la garantie et si
 * CAP_AUTO ≥ somme assurée (R3). Le calcul ne fait pas de flottants.
 */
export function canCarryAlone(autoCapacity, sumInsured) {
    return new Decimal(autoCapacity).gte(new Decimal(sumInsured));
}
//# sourceMappingURL=appetite.js.map