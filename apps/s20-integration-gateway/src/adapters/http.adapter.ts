import { AdapterError } from '../domain/errors.js';
import type { DispatchOutcome, DispatchPayload, PartnerAdapter } from './types.js';

export const httpAdapter: PartnerAdapter = {
  type: 'API',
  async send(payload, endpoint, credentials): Promise<DispatchOutcome> {
    if (!endpoint) {
      throw new AdapterError('Endpoint API manquant', 'API');
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
    if (credentials.apiKey) headers['x-api-key'] = credentials.apiKey;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);
    const started = Date.now();

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers,
        signal: controller.signal,
        body: JSON.stringify(payload),
      });

      const durationMs = Date.now() - started;
      let responseBody: unknown = null;
      try {
        responseBody = await res.json();
      } catch {
        responseBody = await res.text().catch(() => null);
      }

      const externalId =
        typeof responseBody === 'object' &&
        responseBody !== null &&
        'id' in responseBody &&
        typeof (responseBody as { id: unknown }).id === 'string'
          ? (responseBody as { id: string }).id
          : null;

      if (!res.ok) {
        throw new AdapterError(
          `HTTP ${res.status}: ${String(responseBody).slice(0, 200)}`,
          'API',
        );
      }

      return { externalId, httpStatus: res.status, durationMs, responseBody };
    } catch (err) {
      if (err instanceof AdapterError) throw err;
      throw new AdapterError(`Appel HTTP échoué: ${(err as Error).message}`, 'API');
    } finally {
      clearTimeout(timeout);
    }
  },
};