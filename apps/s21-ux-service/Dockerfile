# syntax=docker/dockerfile:1.7

FROM node:22-alpine AS build
WORKDIR /app
RUN mkdir -p ./apps/s21-ux-service
# Force Prisma à télécharger le binaire pour Alpine + OpenSSL 3
ENV PRISMA_CLI_BINARY_TARGETS=linux-musl-openssl-3.0.x
RUN npm install -g corepack@latest \
 && corepack enable \
 && corepack prepare pnpm@9.15.0 --activate

COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY libs ./libs
COPY apps/s21-ux-service/package.json ./apps/s21-ux-service/

RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
        pnpm install
        #pnpm install --frozen-lockfile
COPY apps/s21-ux-service ./apps/s21-ux-service
WORKDIR /app/apps/s21-ux-service
# Prisma generate AVANT le build (sortie par défaut : node_modules/.prisma/client)
RUN apk add --no-cache openssl
RUN pnpm --filter s21-ux-service build \
 && pnpm --filter s21-ux-service exec prisma generate \ 
 && pnpm --filter s21-ux-service deploy --prod /out/s21

# Copie explicite du client Prisma dans le deploy output
RUN set -eux; \
   PRISMA_DIR=$(find /app -type d -name ".prisma" 2>/dev/null | head -1); \
    if [ -z "$PRISMA_DIR" ]; then \
      echo "ERREUR: .prisma introuvable après generate"; exit 1; \
    fi; \
    mkdir -p /out/s21/node_modules; \
    cp -r "$PRISMA_DIR" /out/s21/node_modules/.prisma

RUN test -f /out/s21/dist/server.js \
 || (echo "ERREUR: dist/server.js absent — vérifier 'files' dans package.json" && exit 1)
RUN test -f /out/s21/node_modules/.prisma/client/index.js \
 || (echo "ERREUR: client Prisma absent" && exit 1)

# ---------- cible migrate ----------
FROM build AS migrate
WORKDIR /app/apps/s21-ux-service
CMD ["npx", "prisma", "migrate", "deploy"]

# ---------- runtime ----------
FROM node:22-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
USER node
COPY --from=build --chown=node:node /out/s21 ./
EXPOSE 3000
CMD ["node", "dist/server.js"]