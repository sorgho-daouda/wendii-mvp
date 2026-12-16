# syntax=docker/dockerfile:1.7

FROM node:22-alpine AS build
WORKDIR /app
RUN mkdir -p ./apps/s20-integration-gateway
RUN npm install -g corepack@latest \
 && corepack enable \
 && corepack prepare pnpm@9.15.0 --activate

COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY .npmrc* ./
COPY libs ./libs
COPY apps/s20-integration-gateway/package.json ./apps/s20-integration-gateway/

RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
     pnpm install 
    #pnpm install --frozen-lockfile

COPY apps/s20-integration-gateway ./apps/s20-integration-gateway

# Prisma generate AVANT build (sortie par défaut)
WORKDIR /app/apps/s20-integration-gateway
RUN apk add --no-cache openssl
RUN pnpm --filter s20-integration-gateway exec prisma generate \
 && pnpm --filter s20-integration-gateway build \
 && pnpm --filter s20-integration-gateway deploy --prod /out/s20

# Copie du client Prisma dans le deploy output
RUN set -eux; \
    PRISMA_DIR=$(find /app -type d -name ".prisma" 2>/dev/null | head -1); \
    if [ -z "$PRISMA_DIR" ]; then \
      echo "ERREUR: .prisma introuvable après generate"; exit 1; \
    fi; \
    mkdir -p /out/s20/node_modules; \
    cp -r "$PRISMA_DIR" /out/s20/node_modules/.prisma

RUN test -f /out/s20/dist/server.js \
 || (echo "ERREUR: dist/server.js absent — vérifier 'files' dans package.json" && exit 1)
RUN test -f /out/s20/node_modules/.prisma/client/index.js \
 || (echo "ERREUR: client Prisma absent" && exit 1)

# ---------- cible migrate ----------
FROM build AS migrate
WORKDIR /app/apps/s20-integration-gateway
CMD ["npx", "prisma", "migrate", "deploy"]

# ---------- runtime ----------
FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
USER node
COPY --from=build --chown=node:node /out/s20 ./
EXPOSE 3020
CMD ["node", "dist/server.js"]