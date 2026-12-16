

import { prisma } from '../infra/prisma.js';

export interface JwtUserClaims {
  sub: string;
  email?: string | undefined;
  preferred_username?: string | undefined;
  given_name?: string | undefined;
  family_name?: string | undefined;
  realm_access?: { roles?: string[] } | undefined;
  partner_id?: string | undefined;
}

/**
 * Résout l'utilisateur portail depuis les claims JWT.
 * Création lazy au premier appel (pas de provisioning préalable en Phase 0).
 */
export async function resolvePortalUser(claims: JwtUserClaims) {
  const existing = await prisma.portalUser.findUnique({
    where: { keycloakSub: claims.sub },
  });
  if (existing) {
    // Met à jour lastLoginAt (throttlé : 1 mise à jour max par requête, négligeable)
    await prisma.portalUser.update({
      where: { id: existing.id },
      data: { lastLoginAt: new Date() },
    });
    return existing;
  }

  const role = pickPrimaryRole(claims.realm_access?.roles ?? []);
  const displayName =
    [claims.given_name, claims.family_name].filter(Boolean).join(' ') ||
    claims.preferred_username ||
    null;

  return prisma.portalUser.create({
    data: {
      keycloakSub: claims.sub,
      email: claims.email ?? `${claims.sub}@unknown.local`,
      displayName,
      role,
      partnerId: claims.partner_id ?? null,
      lastLoginAt: new Date(),
    },
  });
}

function pickPrimaryRole(roles: string[]): string {
  const priority = ['admin', 'gouvernance', 'regulateur', 'assureur', 'apporteur', 'usager'];
  for (const r of priority) {
    if (roles.includes(r)) return r.toUpperCase();
  }
  return 'USAGER';
}