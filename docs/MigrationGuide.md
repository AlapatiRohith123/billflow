# Migration Guide

## Create A Migration

Use Prisma migrations from the backend workspace:

```bash
corepack pnpm --filter @billflow/backend prisma:migrate
```

For review-only SQL generation:

```bash
corepack pnpm --filter @billflow/backend exec prisma migrate diff --from-empty --to-schema-datamodel prisma/schema.prisma --script
```

## Generate Client

```bash
corepack pnpm --filter @billflow/backend prisma:generate
```

## Seed System Data

```bash
corepack pnpm --filter @billflow/backend prisma:seed
```

The seed process creates system roles, permissions, role-permission mappings, and subscription plans. It does not create demo tenants or demo users.

## Operational Notes

- Review generated SQL before applying it to shared environments.
- Keep financial migrations backward compatible whenever possible.
- Avoid destructive migrations without an explicit data-retention plan.
- Use tenant-scoped indexes for new tenant-owned tables.
