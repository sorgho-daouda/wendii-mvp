/**
 * Enveloppe d'événement conforme à CloudEvents 1.0
 * https://cloudevents.io/
 */
export interface CloudEvent<T = unknown> {
  /** Identifiant unique de l'événement (utilisé pour la déduplication) */
  id: string;
  /** Source de l'événement (ex: "wendii/s04-intake") */
  source: string;
  /** Type d'événement (ex: "dossier.submitted") */
  type: string;
  /** Date de l'événement au format ISO 8601 */
  time: string;
  /** Identifiant de corrélation (le dossierId) */
  subject: string;
  /** Version du schéma de l'événement */
  datacontenttype: 'application/json';
  dataschema?: string;
  /** Données métier */
  data: T;
  /** Métadonnées additionnelles (traces, version de service) */
  extensions?: {
    traceparent?: string;
    serviceVersion?: string;
    schemaVersion?: number;
  };
}

/**
 * Ligne d'outbox en base de données.
 * L'écriture métier + l'écriture outbox se font dans la même transaction.
 */
export interface OutboxEntry {
  id: string;
  eventType: string;
  subject: string;
  payload: string;       // JSON sérialisé du CloudEvent
  schemaVersion: number;
  createdAt: Date;
  publishedAt: Date | null;
  attempts: number;
  lastError: string | null;
}

/**
 * Ligne de suivi des événements traités (idempotence consommateur).
 */
export interface ProcessedEvent {
  eventId: string;
  consumerName: string;
  processedAt: Date;
}