# Repository Pattern

Repositories isolate Prisma from higher application layers. Services should depend on repositories for persistence and should not pass Prisma model delegates through the application.

## Base Repository

`BaseRepository` supports:

- `findById`
- `findMany`
- `create`
- `update`
- `delete`
- `paginate`
- `exists`
- `count`

The default delete behavior is soft delete by setting `deletedAt`. Hard delete can be enabled by passing `false` to the base constructor for tables that should not retain deleted records.

## Concrete Repositories

The backend includes repositories for:

- Tenant
- User
- Plan
- Subscription
- Invoice
- Payment

Repository methods should stay focused on data access. They may encode common query shapes, but authentication, authorization, billing decisions, and workflow rules belong in services.

## Transactions

Use `runInTransaction` for application workflows that must commit atomically. Transaction clients should be passed into repositories or lower-level data access functions when multi-write workflows are introduced.
