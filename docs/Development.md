# Development

## Prerequisites

- Node.js 22 or newer
- pnpm 10 or newer
- Docker Desktop

## Local Setup

```bash
pnpm install
cp apps/frontend/.env.example apps/frontend/.env.local
cp apps/backend/.env.example apps/backend/.env
docker compose up -d postgres redis
pnpm --filter @billflow/backend prisma:generate
pnpm dev
```

## Services

- Frontend: http://localhost:3000
- Backend health: http://localhost:4000/api/v1/health
- PostgreSQL: localhost:5432
- Redis: localhost:6379
- Nginx gateway: http://localhost:8080

## Validation

```bash
pnpm lint
pnpm typecheck
pnpm build
```
