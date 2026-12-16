import { randomUUID } from 'node:crypto';

export function cloudEvent(
  type: string,
  subject: string,
  data: Record<string, unknown>,
): string {
  return JSON.stringify({
    specversion: '1.0',
    id: randomUUID(),
    source: '/services/s03-capacity-ledger',
    type,
    subject,
    time: new Date().toISOString(),
    data,
  });
}