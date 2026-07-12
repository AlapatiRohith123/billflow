FROM node:22-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable
WORKDIR /app

FROM base AS builder
# Copy root workspace configurations AND the base tsconfig file
COPY package.json pnpm-workspace.yaml tsconfig.base.json* pnpm-lock.yaml* ./
COPY packages/shared ./packages/shared
COPY apps/frontend ./packages/../apps/frontend

# Install dependencies natively
RUN pnpm install --frozen-lockfile=false

# Build the packages sequentially
RUN pnpm --filter @billflow/shared build
RUN pnpm --filter @billflow/frontend build

FROM node:22-alpine AS runner
ENV NODE_ENV=production
WORKDIR /app
COPY --from=builder /app/apps/frontend/.next/standalone ./
COPY --from=builder /app/apps/frontend/.next/static ./apps/frontend/.next/static
COPY --from=builder /app/apps/frontend/public ./apps/frontend/public
EXPOSE 3000
CMD ["node", "apps/frontend/server.js"]