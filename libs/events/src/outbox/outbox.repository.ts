import { PrismaClient, Prisma } from '@prisma/client';
import { OutboxEntry } from '../types.js';
import { randomUUID } from 'node:crypto';

/**
 * Repository d'outbox : insertion dans la même transaction que l'écriture métier.
 * Utilisé depuis n'importe quel service via le client Prisma de ce service.
 */
export class OutboxRepository {
  constructor(private readonly prisma: PrismaClient) {}

  /**
   * Enregistre un événement dans l'outbox.
   * DOIT être appelé à l'intérieur d'une transaction Prisma avec l'écriture métier.
   */
  async enqueue<T>(
    tx: Prisma.TransactionClient,
    params: {
      eventType: string;
      subject: string;
      data: T;
      source: string;
      schemaVersion?: number;
    }
  ): Promise<string> {
    const eventId = randomUUID();
    const event = {
      id: eventId,
      source: params.source,
      type: params.eventType,
      time: new Date().toISOString(),
      subject: params.subject,
      datacontenttype: 'application/json' as const,
      data: params.data,
      extensions: {
        schemaVersion: params.schemaVersion ?? 1,
      },
    };

    await tx.outboxEntry.create({
      data: {
        id: eventId,
        eventType: params.eventType,
        subject: params.subject,
        payload: JSON.stringify(event),
        schemaVersion: params.schemaVersion ?? 1,
        createdAt: new Date(),
      },
    });

    return eventId;
  }

  /**
   * Récupère un lot d'événements non publiés (pour le relais).
   */
  async fetchPending(limit = 100): Promise<OutboxEntry[]> {
    const rows = await this.prisma.outboxEntry.findMany({
      where: { publishedAt: null },
      orderBy: { createdAt: 'asc' },
      take: limit,
    });
    return rows as unknown as OutboxEntry[];
  }

  /**
   * Marque un événement comme publié.
   */
  async markPublished(eventId: string): Promise<void> {
    await this.prisma.outboxEntry.update({
      where: { id: eventId },
      data: { publishedAt: new Date() },
    });
  }

  /**
   * Incrémente le compteur de tentatives et enregistre l'erreur.
   */
  async markFailed(eventId: string, error: string): Promise<void> {
    await this.prisma.outboxEntry.update({
      where: { id: eventId },
      data: {
        attempts: { increment: 1 },
        lastError: error,
      },
    });
  }
}