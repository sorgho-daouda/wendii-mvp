# syntax=docker/dockerfile:1.7

FROM node:22-alpine AS build
WORKDIR /app
RUN mkdir -p ./apps/s17-audit
RUN npm install -g corepack@latest \
 && corepack enable \
 && corepack prepare pnpm@9.15.0 --activate

COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY .npmrc* ./
COPY libs ./libs
COPY apps/s17-audit/package.json ./apps/s17-audit/

RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
    pnpm install 
    #pnpm install --frozen-lockfile

COPY apps/s17-audit ./apps/s17-audit
WORKDIR /app/apps/s17-audit
RUN apk add --no-cache openssl
RUN pnpm --filter s17-audit exec prisma generate \
 && pnpm --filter s17-audit build \
 && pnpm --filter s17-audit deploy --prod /out/s17

RUN set -eux; \
    PRISMA_DIR=$(find /app -type d -name ".prisma" 2>/dev/null | head -1); \
    if [ -z "$PRISMA_DIR" ]; then \
      echo "ERREUR: .prisma introuvable après generate"; exit 1; \
    fi; \
    mkdir -p /out/s17/node_modules; \
    cp -r "$PRISMA_DIR" /out/s17/node_modules/.prisma

RUN test -f /out/s17/dist/server.js \
 || (echo "ERREUR: dist/server.js absent — vérifier 'files' dans package.json" && exit 1)
RUN test -f /out/s17/node_modules/.prisma/client/index.js \
 || (echo "ERREUR: client Prisma absent" && exit 1)

FROM build AS migrate
WORKDIR /app/apps/s17-audit
CMD ["npx", "prisma", "migrate", "deploy"]

FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
USER node
COPY --from=build --chown=node:node /out/s17 ./
EXPOSE 3017
CMD ["node", "dist/server.js"]