FROM node:25-alpine

WORKDIR /app
COPY tsconfig.json package*.json .env ./
COPY src ./src
# Используем npm install вместо npm ci из-за известного бага npm
# с опциональными платформозависимыми пакетами (fsevents, @emnapi/core и др.)
# https://github.com/npm/cli/issues/8805
RUN npm install
RUN npm run build