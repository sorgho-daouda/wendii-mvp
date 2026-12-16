import { describe, it, expect } from 'vitest';
import { canonicalJSON, computeEntryHash } from '../src/lib/hash.js';

describe('canonicalJSON', () => {
  it('produit la même chaîne quel que soit l\'ordre des clés', () => {
    const a = canonicalJSON({ b: 2, a: 1 });
    const b = canonicalJSON({ a: 1, b: 2 });
    expect(a).toBe(b);
  });

  it('gère les tableaux et les imbrications', () => {
    expect(canonicalJSON({ x: [1, { z: 3, y: 2 }] })).toBe('{"x":[1,{"y":2,"z":3}]}');
  });

  it('gère null et undefined', () => {
    expect(canonicalJSON(null)).toBe('null');
    expect(canonicalJSON(undefined)).toBe('null');
  });
});

describe('computeEntryHash', () => {
  it('est déterministe', () => {
    const input = {
      prevHash: null,
      eventType: 'leader.designated',
      subject: 'lp_001',
      occurredAt: '2026-10-22T14:32:15.123Z',
      payload: { partnerId: 'ins_alpha', seed: 'abc' },
    };
    const h1 = computeEntryHash(input);
    const h2 = computeEntryHash(input);
    expect(h1).toBe(h2);
    expect(h1).toMatch(/^[a-f0-9]{64}$/);
  });

  it('change si le payload change', () => {
    const base = {
      prevHash: null,
      eventType: 'x',
      subject: 'y',
      occurredAt: '2026-10-22T14:32:15.123Z',
      payload: { a: 1 },
    };
    expect(computeEntryHash(base)).not.toBe(computeEntryHash({ ...base, payload: { a: 2 } }));
  });

  it('change si prevHash change', () => {
    const base = {
      prevHash: 'abc',
      eventType: 'x',
      subject: 'y',
      occurredAt: '2026-10-22T14:32:15.123Z',
      payload: {},
    };
    expect(computeEntryHash(base)).not.toBe(computeEntryHash({ ...base, prevHash: 'def' }));
  });
});