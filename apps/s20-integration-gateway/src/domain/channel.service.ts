import { prisma } from '../infra/prisma.js';
import { ConflictError, NotFoundError } from './errors.js';

/* export interface CreateChannelInput {
  partnerId: string;
  channelType: 'API' | 'EDI' | 'PORTAL' | 'MANUAL';
  endpoint?: string;
  vaultPath: string;
  active?: boolean;
} */

export interface CreateChannelInput {
  partnerId: string;
  channelType: 'API' | 'EDI' | 'PORTAL' | 'MANUAL';
  endpoint?: string | undefined;
  vaultPath: string;
  active?: boolean | undefined;
}

export async function createChannel(input: CreateChannelInput) {
  const existing = await prisma.integrationChannel.findUnique({
    where: { partnerId_channelType: { partnerId: input.partnerId, channelType: input.channelType } },
  });
  if (existing) throw new ConflictError('Canal déjà configuré pour ce partenaire');

  return prisma.integrationChannel.create({
    data: {
      partnerId: input.partnerId,
      channelType: input.channelType,
      endpoint: input.endpoint ?? null,
      vaultPath: input.vaultPath,
      active: input.active ?? true,
    },
  });
}

export async function getChannel(partnerId: string, channelType: string) {
  const channel = await prisma.integrationChannel.findUnique({
    where: { partnerId_channelType: { partnerId, channelType: channelType as never } },
  });
  if (!channel) throw new NotFoundError('Canal introuvable');
  return channel;
}

export async function listChannels(filters: { partnerId?: string; active?: boolean } = {}) {
  return prisma.integrationChannel.findMany({
    where: {
      ...(filters.partnerId !== undefined ? { partnerId: filters.partnerId } : {}),
      ...(filters.active !== undefined ? { active: filters.active } : {}),
    },
    orderBy: [{ partnerId: 'asc' }, { channelType: 'asc' }],
  });
}

export async function updateChannelActive(partnerId: string, channelType: string, active: boolean) {
  const channel = await getChannel(partnerId, channelType);
  return prisma.integrationChannel.update({
    where: { id: channel.id },
    data: { active },
  });
}