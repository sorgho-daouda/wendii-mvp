import { logger } from '../app.js';

const S01_BASE_URL = process.env.S01_BASE_URL ?? 'http://s01-partner-referential:3001';

const cache = new Map<string, { value: unknown; expiresAt: number }>();
const CACHE_TTL_MS = 60_000;

/**
 * Récupère un paramètre depuis S01 (avec cache mémoire court).
 * En prod, S01 publie `parameter.version.published` et S02 pourrait
 * maintenir un cache local alimenté par événements.
 */
export async function getParameter(code: string, branch: string): Promise<number> {
  const key = `${code}:${branch}`;
  const cached = cache.get(key);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value as number;
  }
  const url = `${S01_BASE_URL}/v1/parameters/${encodeURIComponent(code)}?branch=${encodeURIComponent(branch)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`getParameter ${code}/${branch}: HTTP ${res.status}`);
  const body = (await res.json()) as { value: number };
  cache.set(key, { value: body.value, expiresAt: Date.now() + CACHE_TTL_MS });
  logger.debug({ code, branch, value: body.value }, 'Paramètre chargé depuis S01');
  return body.value;
}

// apps/s02-leader-registry/src/domain/parameters.ts (ajout)
export function invalidateParameterCache(code: string, branch: string | null): void {
  if (branch === null) {
    // Paramètre global modifié : invalide toutes les branches pour ce code
    for (const key of cache.keys()) {
      if (key.startsWith(`${code}:`)) cache.delete(key);
    }
    return;
  }
  cache.delete(`${code}:${branch}`);
}