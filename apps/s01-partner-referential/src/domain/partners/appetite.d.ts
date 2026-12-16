import Decimal from 'decimal.js';
/** CAP_AUTO = rétention + traité automatique (RG-16, R3). */
export declare function computeAutoCapacity(retention: Decimal.Value, treaty: Decimal.Value): Decimal;
/**
 * Un assureur est éligible SC-D s'il couvre la garantie et si
 * CAP_AUTO ≥ somme assurée (R3). Le calcul ne fait pas de flottants.
 */
export declare function canCarryAlone(autoCapacity: Decimal.Value, sumInsured: Decimal.Value): boolean;
//# sourceMappingURL=appetite.d.ts.map