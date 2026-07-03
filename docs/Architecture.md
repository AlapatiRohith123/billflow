# Architecture

BillFlow is structured as a pnpm monorepo with independent frontend and backend applications plus a shared package for contracts, constants, and small pure utilities.

## Runtime Boundaries

- `apps/frontend` owns the browser experience, dashboard shell, route-level UI, client state, and API client configuration.
- `apps/backend` owns HTTP APIs, infrastructure integrations, validation, logging, persistence access, and background job wiring.
- `packages/shared` contains framework-agnostic TypeScript artifacts that are safe to consume from either runtime.

## Backend Shape

The backend follows a clean layered structure:

- Routes map HTTP paths to controllers.
- Controllers translate HTTP details into application calls.
- Services contain application behavior.
- Repositories isolate database access behind Prisma.
- Infrastructure modules manage Prisma, Redis, logging, queues, email, and storage.

Business tables and authentication are intentionally absent from this milestone. The foundation is ready for domain modules to be added without changing the platform skeleton.

## Multi-Tenancy Direction

Tenant resolution will be introduced at the API boundary after authentication is implemented. The planned model is organization-scoped records, tenant-aware repositories, request context propagation, and policy checks in application services.
