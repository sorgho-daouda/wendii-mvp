import { prisma } from '../infra/prisma.js';

export async function getPreference(userId: string, key: string) {
  const row = await prisma.userPreference.findUnique({
    where: { userId_key: { userId, key } },
  });
  return row?.value ?? null;
}

export async function listPreferences(userId: string) {
  return prisma.userPreference.findMany({ where: { userId } });
}

export async function setPreference(userId: string, key: string, value: unknown) {
  return prisma.userPreference.upsert({
    where: { userId_key: { userId, key } },
    update: { value: value as object },
    create: { userId, key, value: value as object },
  });
}