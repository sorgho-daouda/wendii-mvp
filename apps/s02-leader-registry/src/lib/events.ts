// apps/s02-leader-registry/src/lib/events.ts
import { randomUUID } from 'node:crypto';

/** Construit une enveloppe CloudEvents 1.0 sérialisée. */
export function cloudEvent(
  type: string,
  subject: string,
  data: Record<string, unknown>,
): string {
  return JSON.stringify({
    specversion: '1.0',
    id: randomUUID(),
    source: '/services/s02-leader-registry',
    type,
    subject,
    time: new Date().toISOString(),
    data,
  });
}