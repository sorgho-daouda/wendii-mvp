// apps/s21-ux-service/src/lib/http-clients.ts
import { loadConfig } from '../config.js';

const config = loadConfig();

/**
 * Client HTTP générique vers un service interne.
 * Relaie le JWT de l'utilisateur (Authorization: Bearer ...) et le
 * x-request-id pour la traçabilité distribuée.
 */
async function callService<T>(
  baseUrl: string,
  path: string,
  init: {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | undefined;
    token?: string | undefined;
    requestId?: string | undefined;
    body?: unknown;
    timeoutMs?: number | undefined;
  } = {},
): Promise<T>{
  const method = init.method ?? 'GET';

  const headers: Record<string, string> = { Accept: 'application/json' };
  if (init.token) headers['Authorization'] = `Bearer ${init.token}`;
  if (init.requestId) headers['x-request-id'] = init.requestId;
  if (init.body !== undefined) headers['Content-Type'] = 'application/json';

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), init.timeoutMs ?? 5_000);

  // exactOptionalPropertyTypes : n'ajouter body que s'il est défini
  const requestInit: RequestInit = {
    method,
    headers,
    signal: controller.signal,
    ...(init.body !== undefined ? { body: JSON.stringify(init.body) } : {}),
  };

  try {
    const res = await fetch(`${baseUrl}${path}`, requestInit);
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`${method} ${path} → HTTP ${res.status}: ${text.slice(0, 200)}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timeout);
  }
}

// ---------------------------------------------------------------------------
// S01 — partner-referential
// ---------------------------------------------------------------------------

export interface S01ParameterView {
  code: string;
  branch: string | null;
  value: unknown;
  version: number;
}

export const s01Client = {
  getParameter: (token: string, code: string, branch?: string, requestId?: string) =>
    callService<S01ParameterView>(
      config.S01_BASE_URL,
      `/v1/parameters/${encodeURIComponent(code)}${branch ? `?branch=${encodeURIComponent(branch)}` : ''}`,
      { token, requestId },
    ),

  coherenceCheck: (token: string, branch: string, requestId?: string) =>
    callService<{ valid: boolean; reason?: string }>(
      config.S01_BASE_URL,
      `/v1/parameters/coherence-check?branch=${encodeURIComponent(branch)}`,
      { token, requestId },
    ),
};

// ---------------------------------------------------------------------------
// S02 — leader-registry
// ---------------------------------------------------------------------------

export interface S02LeaderStatsView {
  totalProposals: number;
  totalDesignated: number;
  attributionRate: number;
  averageWindowMs: number;
  designationsByPartner: Record<string, number>;
}

export const s02Client = {
  leaderStats: (
    token: string,
    query: { partner?: string; branch?: string; from?: string; to?: string } = {},
    requestId?: string,
  ) => {
    const qs = new URLSearchParams();
    if (query.partner) qs.set('partner', query.partner);
    if (query.branch) qs.set('branch', query.branch);
    if (query.from) qs.set('from', query.from);
    if (query.to) qs.set('to', query.to);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return callService<S02LeaderStatsView>(
      config.S02_BASE_URL,
      `/v1/leader-stats${suffix}`,
      { token, requestId },
    );
  },

  listLeaders: (
    token: string,
    branch: string,
    category: string,
    requestId?: string,
  ) =>
    callService<Array<{ partnerId: string; activeCount: number; maxCount: number; available: number }>>(
      config.S02_BASE_URL,
      `/v1/leaders?branch=${encodeURIComponent(branch)}&category=${encodeURIComponent(category)}`,
      { token, requestId },
    ),
};

// ---------------------------------------------------------------------------
// S03 — capacity-ledger
// ---------------------------------------------------------------------------

export interface S03PartnerCapacityView {
  partnerId: string;
  branch: string;
  reservedTotal: string;
  committedTotal: string;
  activeReservations: number;
}

export const s03Client = {
  partnerCapacity: (token: string, partnerId: string, branch: string, requestId?: string) =>
    callService<S03PartnerCapacityView>(
      config.S03_BASE_URL,
      `/v1/capacity/${encodeURIComponent(partnerId)}?branch=${encodeURIComponent(branch)}`,
      { token, requestId },
    ),
};