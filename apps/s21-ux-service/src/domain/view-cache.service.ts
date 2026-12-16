import { prisma } from '../infra/prisma.js';

/** Récupère une vue cachée si non expirée. */
export async function getCached<T>(cacheKey: string): Promise<T | null> {
  const row = await prisma.viewCache.findUnique({ where: { cacheKey } });
  if (!row) return null;
  if (row.expiresAt.getTime() < Date.now()) {
    // Suppression paresseuse (le worker de purge passera aussi)
    await prisma.viewCache.delete({ where: { id: row.id } }).catch(() => undefined);
    return null;
  }
  return row.payload as T;
}

/** Stocke une vue avec TTL. */
export async function setCached<T>(cacheKey: string, payload: T, ttlSeconds: number): Promise<void> {
  const expiresAt = new Date(Date.now() + ttlSeconds * 1_000);
  await prisma.viewCache.upsert({
    where: { cacheKey },
    update: { payload: payload as object, expiresAt },
    create: { cacheKey, payload: payload as object, expiresAt },
  });
}

/** Invalide une entrée de cache (appelé par les consommateurs d'événements). */
export async function invalidate(cacheKey: string): Promise<void> {
  await prisma.viewCache.deleteMany({ where: { cacheKey } });
}