# syntax=docker/dockerfile:1.7

FROM node:22-alpine AS build
WORKDIR /app
RUN mkdir -p ./apps/s03-capacity-ledger
RUN npm install -g corepack@latest \
 && corepack enable \
 && corepack prepare pnpm@9.15.0 --activate

COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY apps/s03-capacity-ledger/package.json ./apps/s03-capacity-ledger/
COPY libs ./libs

RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
        pnpm install
        #pnpm install --frozen-lockfile

COPY apps/s03-capacity-ledger ./apps/s03-capacity-ledger
WORKDIR /app/apps/s03-capacity-ledger
RUN apk add --no-cache openssl

#RUN pnpm --filter s03-capacity-ledger build \
# && pnpm --filter s03-capacity-ledger exec prisma generate \
# && pnpm --filter s03-capacity-ledger deploy --prod /out/s03

#RUN test -f /out/s03/dist/server.js || (echo "dist absent" && exit 1)
#RUN test -d /out/s03/src/generated/prisma || (echo "client Prisma absent" && exit 1)

# 1. Prisma generate AVANT build (sortie par défaut : node_modules/.prisma/client)
RUN pnpm --filter s03-capacity-ledger exec prisma generate \
 && pnpm --filter s03-capacity-ledger build \
 && pnpm --filter s03-capacity-ledger deploy --prod /out/s03

# 2. Copier explicitement .prisma dans l'output de deploy
#    (pnpm deploy ne le copie pas : ce n'est pas une dépendance déclarée)
RUN set -eux; \
    PRISMA_DIR=$(find /app -type d -name ".prisma" 2>/dev/null | head -1); \
    if [ -z "$PRISMA_DIR" ]; then \
      echo "ERREUR: .prisma introuvable après prisma generate"; \
      find /app -type d -name ".pnpm" -exec ls -la {} \; 2>/dev/null | head -20; \
      exit 1; \
    fi; \
    echo "Client Prisma trouvé: $PRISMA_DIR"; \
    mkdir -p /out/s03/node_modules; \
    cp -r "$PRISMA_DIR" /out/s03/node_modules/.prisma

# 3. Vérifications finales (nouveaux chemins)
RUN test -f /out/s03/dist/server.js \
 || (echo "ERREUR: dist/server.js absent — vérifier 'files' dans package.json" && exit 1)
RUN test -f /out/s03/node_modules/.prisma/client/index.js \
 || (echo "ERREUR: client Prisma absent du deploy" && exit 1)
RUN test -d /out/s03/node_modules/@prisma/client \
 || (echo "ERREUR: @prisma/client absent du deploy" && exit 1)

FROM build AS migrate
WORKDIR /app/apps/s03-capacity-ledger
CMD ["npx", "prisma", "migrate", "deploy"]

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
USER node
COPY --from=build --chown=node:node /out/s03 ./
EXPOSE 3003
CMD ["node", "dist/server.js"]