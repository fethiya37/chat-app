# ======================================================
# 🧱 Stage 1: Build NestJS App with Prisma Client
# ======================================================
FROM node:22-alpine AS builder

WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install --force

COPY prisma ./prisma
RUN npx prisma generate
COPY . .
RUN npm run build

# ======================================================
# 🚀 Stage 2: Production Runtime
# ======================================================
FROM node:22-alpine AS production

WORKDIR /usr/src/app
COPY --from=builder /usr/src/app/dist ./dist
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/package*.json ./
COPY --from=builder /usr/src/app/prisma ./prisma
COPY --from=builder /usr/src/app/pm2.config.js ./pm2.config.js

EXPOSE 3000
EXPOSE 5555

CMD sh -c "\
  echo '🏗️ Running Prisma migrations...' && \
  npx prisma migrate deploy && \
  echo '🌱 Running Prisma seed...' && \
  npx prisma db seed && \
  echo '🚀 Starting NestJS server with PM2...' && \
  npx pm2-runtime pm2.config.js \
"
