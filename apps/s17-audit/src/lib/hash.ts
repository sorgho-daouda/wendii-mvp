import { createHash } from 'node:crypto';

/**
 * Sérialisation canonique : tri récursif des clés d'objet.
 * Deux objets logiquement identiques produisent la même chaîne,
 * indépendamment de l'ordre d'insertion des clés.
 */
export function canonicalJSON(value: unknown): string {
  if (value === null || value === undefined) return 'null';
  if (typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalJSON).join(',')}]`;
  const obj = value as Record<string, unknown>;
  const keys = Object.keys(obj).sort();
  return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJSON(obj[k])}`).join(',')}}`;
}

export interface HashInput {
  prevHash: string | null;
  eventType: string;
  subject: string;
  occurredAt: string; // ISO 8601
  payload: unknown;
}

export function computeEntryHash(input: HashInput): string {
  const canonical = [
    input.prevHash ?? '',
    input.eventType,
    input.subject,
    input.occurredAt,
    canonicalJSON(input.payload),
  ].join('|');
  return createHash('sha256').update(canonical).digest('hex');
}