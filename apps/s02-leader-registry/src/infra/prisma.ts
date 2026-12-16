import { PrismaClient } from '../generated/prisma/index.js';

export const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
});

/**
 * Type du client transactionnel Prisma.
 * Utilisé par les fonctions de domaine qui reçoivent `tx` :
 * `prisma.$transaction(async (tx: PrismaTx) => { ... })`.
 */
export type PrismaTx = Omit<
  PrismaClient,
  '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'
>;