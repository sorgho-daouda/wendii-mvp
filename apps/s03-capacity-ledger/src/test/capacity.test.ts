import { describe, it, expect } from 'vitest';
import Decimal from 'decimal.js';

function sumReserved(amounts: string[]): string {
  return amounts
    .reduce((acc, a) => acc.plus(new Decimal(a)), new Decimal(0))
    .toFixed(2);
}

describe('Snapshot de capacité', () => {
  it('somme les réservations actives', () => {
    expect(sumReserved(['1000000.00', '2500000.00', '500000.00'])).toBe('4000000.00');
  });

  it('retourne 0.00 sur liste vide', () => {
    expect(sumReserved([])).toBe('0.00');
  });
});