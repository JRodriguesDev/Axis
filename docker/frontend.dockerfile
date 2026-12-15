FROM node:22-alpine AS base
WORKDIR /frontend
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS development
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev"]

FROM base AS builder
COPY . .
ENV DATABASE_URL="postgresql://build:build@localhost:5432/build"
ENV BETTER_AUTH_SECRET="build-time-placeholder-secret-key-min-32-chars"
ENV BETTER_AUTH_URL="http://localhost:3000"
RUN npx prisma generate --config prisma7.config.ts
RUN npm run build
RUN mkdir -p .next/standalone/.next/cache

FROM gcr.io/distroless/nodejs22-debian12 AS production
WORKDIR /frontend
ENV HOSTNAME="0.0.0.0"
COPY --from=builder --chown=nonroot:nonroot /frontend/.next/standalone ./
COPY --from=builder --chown=nonroot:nonroot /frontend/.next/static ./.next/static
# COPY --from=builder --chown=nonroot:nonroot /frontend/public ./public
USER nonroot
EXPOSE 3000
CMD ["server.js"]
