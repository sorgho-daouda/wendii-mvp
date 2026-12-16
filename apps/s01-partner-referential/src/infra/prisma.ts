/* import { PrismaClient } from '../generated/prisma/index.js';
import { loadConfig } from '../config.js';

const config = loadConfig();

export const prisma = new PrismaClient({
  datasources: { db: { url: config.DATABASE_URL } },
  log: config.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
});

export type PrismaTx = Parameters<Parameters<typeof prisma.$transaction>[0]>[0]; */
import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
});

export type PrismaTx = Omit<
  PrismaClient,
  '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'
>;