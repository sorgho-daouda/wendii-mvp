# syntax=docker/dockerfile:1.7

# ---------- étape 1 : build ----------
FROM node:22-alpine AS build
WORKDIR /app
RUN mkdir -p ./apps/s02-leader-registry
# Corepack + pnpm épinglé (même version qu'en local)

RUN npm install -g corepack@latest \
 && corepack enable \
 && corepack prepare pnpm@12.15.0 --activate
 #&& corepack prepare pnpm@12.6.0 --activate

# Manifests workspace (cache-friendly)
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml .npmrc* ./
COPY apps/s02-leader-registry/package.json ./apps/s02-leader-registry/
COPY libs ./libs

# Installation reproductible
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store 
RUN  pnpm install 
#RUN  pnpm install --frozen-lockfile
# Sources
COPY /apps/s02-leader-registry ./apps/s02-leader-registry

WORKDIR /app/apps/s02-leader-registry
# Build + Prisma generate
RUN pnpm --filter s02-leader-registry build 
RUN  pnpm --filter s02-leader-registry exec prisma generate

#RUN pnpm --filter "./apps/s02-leader-registry" build
#RUN pnpm --filter "./apps/s02-leader-registry" exec prisma generate

# Vérifications pré-deploy (échec rapide si dist absent)
#RUN test -f apps/s02-leader-registry/dist/server.js \
# && test -d apps/s02-leader-registry/src/generated/prisma

# Extraction autonome

# Diagnostic : quels packages pnpm voit-il ?
#RUN pnpm ls -r --depth -1

# Vérifier que le package.json de S02 est bien à l'endroit attendu
#RUN ls -la ./apps/s02-leader-registry/package.json 


#WORKDIR /app/apps/s02-leader-registry

#RUN pnpm --filter "./apps/s02-leader-registry" deploy --prod --legacy /out/s02
RUN pnpm --filter s02-leader-registry deploy --prod --legacy /out/s02

# Vérifications post-deploy (échec rapide si deploy n'a pas tout copié)
#RUN test -f /out/s02/dist/server.js \
# || (echo "ERREUR: dist/ absent du deploy output — vérifier .gitignore / champ files" && exit 1)
#RUN test -d /out/s02/src/generated/prisma \
# || (echo "ERREUR: client Prisma absent du deploy output" && exit 1)

# ---------- cible migrate (pour Compose: build.target=migrate) ----------
FROM build AS migrate
WORKDIR /app/apps/s02-leader-registry
CMD ["npx", "prisma", "migrate", "deploy"]

# ---------- étape 2 : runtime ----------
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
USER node
COPY --from=build --chown=node:node /out/s02 ./
EXPOSE 3002
CMD ["node", "dist/server.js"]