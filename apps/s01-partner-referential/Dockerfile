# syntax=docker/dockerfile:1.7
# ---------- étape 1 : build ----------
FROM node:22-alpine AS build
WORKDIR /app
RUN mkdir -p ./apps/s01-partner-referential
RUN npm install -g corepack@latest \
 && corepack enable \
 && corepack prepare pnpm@9.15.0 --activate
# . Fichiers de workspace (pour la résolution pnpm)
#COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml .npmrc* ./

COPY apps/s01-partner-referential/package.json apps/s01-partner-referential/
COPY libs ./libs

# . Install complet du workspace (SANS --filter) :
#    garantit que node_modules et le store .pnpm existent,
#    et évite les surprises de --frozen-lockfile en mode filtré.
#RUN corepack enable && corepack prepare pnpm@12.6.0 --activate
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store 

#RUN pnpm install --frozen-lockfile
RUN pnpm install
WORKDIR /app/apps/s01-partner-referential
RUN apk add --no-cache openssl
# 1. Prisma generate AVANT build (sortie par défaut)
RUN pnpm --filter s01-partner-referential exec prisma generate \
 && pnpm --filter s01-partner-referential build \
 && pnpm --filter s01-partner-referential deploy --prod /out/s01

# 2. Copie EXPLICITE du client Prisma dans le deploy output
#    (pnpm deploy --prod ne copie pas .prisma : ce n'est pas une dép déclarée)
RUN set -eux; \
    PRISMA_DIR=$(find /app -type d -name ".prisma" 2>/dev/null | head -1); \
    if [ -z "$PRISMA_DIR" ]; then \
      echo "ERREUR: .prisma introuvable après prisma generate"; \
      find /app -type d -name ".pnpm" -exec ls -la {} \; 2>/dev/null | head -20; \
      exit 1; \
    fi; \
    echo "Client Prisma trouvé: $PRISMA_DIR"; \
    mkdir -p /out/s01/node_modules; \
    cp -r "$PRISMA_DIR" /out/s01/node_modules/.prisma

# 3. Vérifications finales (échec rapide au build)
RUN test -f /out/s01/dist/server.js \
 || (echo "ERREUR: dist/server.js absent — vérifier 'files' dans package.json" && exit 1)
RUN test -f /out/s01/node_modules/.prisma/client/index.js \
 || (echo "ERREUR: client Prisma absent du deploy" && exit 1)
RUN test -d /out/s01/node_modules/@prisma/client \
 || (echo "ERREUR: @prisma/client absent du deploy" && exit 1)
FROM build AS migrate
WORKDIR /app/apps/s01-partner-referential
CMD ["npx", "prisma", "migrate", "deploy"]
# ---------- étape 2 : runtime ----------
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /out/s01 ./
EXPOSE 3001
CMD ["node", "dist/server.js"]