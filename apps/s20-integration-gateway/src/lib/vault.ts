import { loadConfig } from '../config.js';

const config = loadConfig();

export interface PartnerCredentials {
  apiKey?: string;
  webhookUrl?: string;
  username?: string;
  password?: string;
}

/**
 * Charge les identifiants d'un partenaire.
 * Phase 0 : lit depuis `process.env`. Le `vaultPath` sert de namespace
 * conventionnel (ex. `secret/data/partners/ins_alpha` →
 *   env PARTNER_INS_ALPHA_API_KEY, PARTNER_INS_ALPHA_WEBHOOK_URL).
 * Phase 1 : appel HTTP à Vault avec `VAULT_TOKEN` (side-car).
 */
export async function loadPartnerCredentials(
  partnerId: string,
  vaultPath: string,
): Promise<PartnerCredentials> {
  // Phase 0 : variables d'environnement (démo / recette)
  const ns = partnerId.replace(/[^A-Z0-9]/gi, '_').toUpperCase();
  const creds: PartnerCredentials = {};
  const apiKey = process.env[`PARTNER_${ns}_API_KEY`];
  const webhookUrl = process.env[`PARTNER_${ns}_WEBHOOK_URL`];
  const username = process.env[`PARTNER_${ns}_USERNAME`];
  const password = process.env[`PARTNER_${ns}_PASSWORD`];
  if (apiKey !== undefined) creds.apiKey = apiKey;
  if (webhookUrl !== undefined) creds.webhookUrl = webhookUrl;
  if (username !== undefined) creds.username = username;
  if (password !== undefined) creds.password = password;

  if (Object.keys(creds).length === 0) {
    // Pas de credentials configurés : le canal MANUAL prendra le relais
    return {};
  }

  // Phase 1 : remplacer par un appel à Vault :
  //   const res = await fetch(`${config.VAULT_ADDR}/v1/${vaultPath}`, {
  //     headers: { 'X-Vault-Token': config.VAULT_TOKEN! },
  //   });
  //   return (await res.json()).data.data as PartnerCredentials;
  return creds;
}