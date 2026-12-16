// libs/events/src/outbox.ts
// Publication transactionnelle : l'événement est écrit dans la même
// transaction que l'agrégat, puis relayé vers le bus par un worker.
export interface OutboxEntry {
  id: string;
  eventType: string;   // ex: leader.window.opened
  subject: string;
  payload: string;     // JSON CloudEvent
  createdAt: Date;
  publishedAt?: Date;
}