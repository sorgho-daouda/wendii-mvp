import type { PrismaTx } from './prisma.js';
export interface DomainEvent {
    type: string;
    subject: string;
    data: Record<string, unknown>;
}
/**
 * Écrit un événement dans l'outbox de la transaction courante.
 * Le relais (eventBus) le publiera après commit.
 */
export declare function appendOutbox(tx: PrismaTx, event: DomainEvent): Promise<void>;
//# sourceMappingURL=outbox.d.ts.map