import type { FastifyPluginAsync } from 'fastify';
import {
  CreateChannelSchema,
  ListChannelsQuerySchema,
  UpdateChannelBodySchema,
} from '../schemas/index.js';
import {
  createChannel,
  getChannel,
  listChannels,
  updateChannelActive,
} from '../domain/channel.service.js';

const routes: FastifyPluginAsync = async (app) => {
  app.post(
    '/v1/channels',
    { preHandler: [app.authenticate, app.requireRole(['admin'])] },
    async (req, reply) => {
      const body = CreateChannelSchema.parse(req.body);
      const channel = await createChannel(body);
      return reply.status(201).send(channel);
    },
  );

  app.get(
    '/v1/channels',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur'])] },
    async (req) => {
      const q = ListChannelsQuerySchema.parse(req.query);
      const filters: { partnerId?: string; active?: boolean } = {};
      if (q.partnerId !== undefined) filters.partnerId = q.partnerId;
      if (q.active !== undefined) filters.active = q.active;
      return listChannels(filters);
    },
  );

  app.get<{ Params: { partnerId: string; channelType: string } }>(
    '/v1/channels/:partnerId/:channelType',
    { preHandler: [app.authenticate, app.requireRole(['admin', 'regulateur'])] },
    async (req) => getChannel(req.params.partnerId, req.params.channelType),
  );

  app.patch<{ Params: { partnerId: string; channelType: string } }>(
    '/v1/channels/:partnerId/:channelType',
    { preHandler: [app.authenticate, app.requireRole(['admin'])] },
    async (req) => {
      const body = UpdateChannelBodySchema.parse(req.body);
      return updateChannelActive(req.params.partnerId, req.params.channelType, body.active);
    },
  );
};

export default routes;