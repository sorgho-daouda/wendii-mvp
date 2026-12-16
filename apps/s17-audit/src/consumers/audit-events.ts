import { appendAuditEntry } from '../domain/audit.service.js';
import type { EventEnvelope } from './base.js';

/**
 * Handler universel : reçoit tout événement CloudEvent et l'archive.
 *
 * - Les événements `audit.*` sont filtrés (S17 ne s'audite pas lui-même).
 * - `subjectType` et `actor` sont déduits heuristiquement du type d'événement
 *   (à enrichir en Phase 1 avec des règles par type).
 */
export async function onAnyEvent(envelope: EventEnvelope): Promise<void> {
  // Skip self
  if (envelope.type.startsWith('audit.')) return;

  const subjectType = inferSubjectType(envelope.type, envelope.subject);
  const actor = extractActor(envelope.data);
  const correlationId = extractCorrelationId(envelope.data);

  await appendAuditEntry({
    source: envelope.source,
    eventId: envelope.id,
    eventType: envelope.type,
    subject: envelope.subject,
    ...(subjectType !== undefined ? { subjectType } : {}),
    ...(actor !== undefined ? { actor } : {}),
    payload: (envelope.data ?? {}) as Record<string, unknown>,
    occurredAt: new Date(envelope.time),
    ...(correlationId !== undefined ? { correlationId } : {}),
  });
}

function inferSubjectType(eventType: string, subject: string): string | undefined {
  if (eventType.startsWith('leader.')) return 'LEADER_PROPOSAL';
  if (eventType.startsWith('capacity.')) return 'RESERVATION';
  if (eventType.startsWith('dossier.')) return 'DOSSIER';
  if (eventType.startsWith('quotation.')) return 'QUOTATION';
  if (eventType.startsWith('dispatch.')) return 'DISPATCH';
  if (eventType.startsWith('policy.')) return 'POLICY';
  if (eventType.startsWith('parameter.')) return 'PARAMETER';
  if (eventType.startsWith('partner.')) return 'PARTNER';
  if (subject.includes(':')) return 'COMPOSITE';
  return undefined;
}

function extractActor(data: unknown): string | undefined {
  if (typeof data !== 'object' || data === null) return undefined;
  const d = data as Record<string, unknown>;
  if (typeof d.actor === 'string') return d.actor;
  if (typeof d.partnerId === 'string') return d.partnerId;
  if (typeof d.userId === 'string') return d.userId;
  return undefined;
}

function extractCorrelationId(data: unknown): string | undefined {
  if (typeof data !== 'object' || data === null) return undefined;
  const d = data as Record<string, unknown>;
  if (typeof d.dossierId === 'string') return d.dossierId;
  if (typeof d.correlationId === 'string') return d.correlationId;
  return undefined;
}