import { registerHandler } from '../infra/consumer.js';
import { onAnyEvent } from './audit-events.js';

export function registerConsumers(): void {
  registerHandler('#', onAnyEvent);
}