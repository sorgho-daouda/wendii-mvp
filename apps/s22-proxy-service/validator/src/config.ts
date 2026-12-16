/* import { z } from 'zod';

const Env = z.object({
  PORT: z.coerce.number().default(4000),
  JWKS_URI: z.string().url(),
  JWT_ISSUER: z.string().url(),
  JWT_ISSUER_ALT: z.string().url().optional(),
  JWT_AUDIENCE: z.string(),
  LOG_LEVEL: z.string().default('info'),
});

export  const config = Env.parse(process.env);
 */

// Validation manuelle, sans dépendance externe.
// Les valeurs sont lues paresseusement : une variable manquante produit
// une erreur claire au démarrage, pas un module vide.

function required(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Variable d'environnement manquante: ${name}`);
  return v;
}

function optional(name: string): string | undefined {
  return process.env[name] || undefined;
}

export const config = {
  PORT: Number(process.env.PORT ?? 4000),
  JWKS_URI: required('JWKS_URI'),
  JWT_ISSUER: required('JWT_ISSUER'),
  JWT_ISSUER_ALT: optional('JWT_ISSUER_ALT'),
  JWT_AUDIENCE: required('JWT_AUDIENCE'),
  LOG_LEVEL: process.env.LOG_LEVEL ?? 'info',
} as const;

export type AppConfig = typeof config;