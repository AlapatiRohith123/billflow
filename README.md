# BillFlow

BillFlow is a production-oriented multi-tenant SaaS foundation for subscription billing, invoices, payments, users, and organization settings.

This milestone establishes the enterprise project foundation without authentication or billing business logic.

## Stack

- Next.js App Router, React, TypeScript, Tailwind CSS, shadcn-style primitives
- Express, TypeScript, Prisma, PostgreSQL, Redis, BullMQ, Pino
- pnpm workspaces, Docker Compose, Nginx, GitHub Actions

## Getting Started

```bash
pnpm install
cp apps/frontend/.env.example apps/frontend/.env.local
cp apps/backend/.env.example apps/backend/.env
docker compose up -d postgres redis
pnpm --filter @billflow/backend prisma:generate
pnpm dev
```

Frontend: http://localhost:3000

Backend: http://localhost:4000/api/v1/health

## Quality Gates

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Documentation

- [Architecture](docs/Architecture.md)
- [Development](docs/Development.md)
- [Folder Structure](docs/FolderStructure.md)
- [Coding Standards](docs/CodingStandards.md)
- [Database Design](docs/DatabaseDesign.md)
- [ER Diagram](docs/ERDiagram.md)
- [Migration Guide](docs/MigrationGuide.md)
- [Repository Pattern](docs/RepositoryPattern.md)
