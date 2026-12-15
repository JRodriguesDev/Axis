FROM node:22-alpine AS base
WORKDIR /backend
COPY package.json package-lock.json ./
RUN npm ci

FROM base AS development
COPY . .
EXPOSE 8080
CMD ["npm", "run", "start:dev"]

FROM base AS builder
COPY . .
RUN npx prisma contract emit
RUN npm run build
RUN npm prune --omit=dev

FROM gcr.io/distroless/nodejs22-debian12 AS production
WORKDIR /backend
COPY --from=builder /backend/dist ./dist
COPY --from=builder /backend/node_modules ./node_modules
COPY --from=builder /backend/package.json ./package.json

USER nonroot
EXPOSE 8080
CMD ["dist/main.js"]
