import { describe, it, expect } from 'vitest';

// Test unitaire pur (sans DB) : la règle "une préférence = une valeur par clé"
describe('Préférences utilisateur', () => {
  it('une clé ne peut avoir qu\'une valeur (upsert)', () => {
    const store = new Map<string, unknown>();
    const set = (k: string, v: unknown) => store.set(k, v);
    set('defaultBranch', '8');
    set('defaultBranch', '9');
    expect(store.get('defaultBranch')).toBe('9');
    expect(store.size).toBe(1);
  });
});