import { describe, it, expect } from 'vitest';

// Le cache est valide tant que Date.now() < expiresAt
function isFresh(expiresAt: number, now: number): boolean {
  return now < expiresAt;
}

describe('ViewCache TTL', () => {
  it('frais avant expiration', () => {
    expect(isFresh(Date.now() + 60_000, Date.now())).toBe(true);
  });
  it('expiré après expiration', () => {
    expect(isFresh(Date.now() - 1, Date.now())).toBe(false);
  });
});