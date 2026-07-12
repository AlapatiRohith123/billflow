FROM node:22-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable
WORKDIR /app

FROM base AS builder
# Copy root workspace configurations AND the base tsconfig file
COPY package.json pnpm-workspace.yaml tsconfig.base.json* pnpm-lock.yaml* ./
COPY packages/shared ./packages/shared
COPY apps/backend ./packages/../apps/backend

# Install dependencies natively
RUN pnpm install --frozen-lockfile=false

# Build the packages sequentially
RUN pnpm --filter @billflow/shared build
RUN pnpm --filter @billflow/backend prisma:generate
RUN pnpm --filter @billflow/backend build

FROM node:22-alpine AS runner
ENV NODE_ENV=production
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages/shared/dist ./packages/shared/dist
COPY --from=builder /app/packages/shared/package.json ./packages/shared/package.json
COPY --from=builder /app/apps/backend/dist ./apps/backend/dist
COPY --from=builder /app/apps/backend/package.json ./apps/backend/package.json
COPY --from=builder /app/apps/backend/node_modules ./apps/backend/node_modules
COPY --from=builder /app/apps/backend/prisma ./apps/backend/prisma
EXPOSE 4000
CMD ["node", "apps/backend/dist/server.js"]