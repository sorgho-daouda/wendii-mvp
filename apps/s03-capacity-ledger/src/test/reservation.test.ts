import { describe, it, expect } from 'vitest';
import Decimal from 'decimal.js';

/**
 * Validation du comportement RG-08 côté domaine, isolé de Prisma.
 * On rejoue la décision "max" sur un mini-modèle en mémoire.
 */
function applyMax(current: string | null, incoming: string): string {
  if (current === null) return incoming;
  return new Decimal(current).gte(incoming) ? current : incoming;
}

describe('RG-08 — non-additivité des réservations', () => {
  it('crée la réservation au premier scénario', () => {
    expect(applyMax(null, '3000000.00')).toBe('3000000.00');
  });

  it('conserve le maximum entre deux scénarios', () => {
    expect(applyMax('3000000.00', '5000000.00')).toBe('5000000.00');
    expect(applyMax('5000000.00', '4000000.00')).toBe('5000000.00');
  });

  it('ne baisse jamais la réservation', () => {
    const r1 = applyMax('5000000.00', '2000000.00');
    expect(r1).toBe('5000000.00');
  });

  it('reste exact en décimal (pas de flottants)', () => {
    expect(applyMax('0.10', '0.20')).toBe('0.20');
  });
});