#FROM node:23-alpine
#WORKDIR /app
#COPY package.json ./
#RUN npm install --omit=dev
#COPY src ./src
#EXPOSE 4000
#CMD ["node", "--experimental-strip-types", "src/server.ts"]

FROM node:23-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY src ./src
EXPOSE 4000
# Node 23 supporte nativement le TypeScript (type stripping) sans flag.
CMD ["node", "src/server.ts"]