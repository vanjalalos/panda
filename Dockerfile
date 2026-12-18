# syntax=docker/dockerfile:1

# 1) Build na procesoru računara koji pravi image (brzo i na Macu sa Apple čipom)
FROM --platform=$BUILDPLATFORM node:20-bookworm-slim AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && rm -rf .next/cache

# 2) Image za server
FROM node:20-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000
# Next.js 13.4 procese povezuje preko "localhost". Bez ovoga u Dockeru jedan sluša na ::1 (IPv6),
# a drugi ga zove na 127.0.0.1, pa sve stranice vraćaju grešku ECONNREFUSED.
ENV NODE_OPTIONS=--dns-result-order=ipv4first
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY next.config.js ./
COPY scripts/test-email.js ./scripts/test-email.js
COPY public ./public
COPY --from=build --chown=node:node /app/.next ./.next
# Dozvole sa računara koji pravi image mogu biti preuske (npr. 600), a sajt ne radi kao root
RUN chmod -R a+rX package.json package-lock.json next.config.js scripts public
USER node
EXPOSE 3000
CMD ["node", "node_modules/next/dist/bin/next", "start"]
