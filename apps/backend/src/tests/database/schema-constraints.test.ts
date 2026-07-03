import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

const backendRoot = process.cwd().endsWith(join("apps", "backend"))
  ? process.cwd()
  : join(process.cwd(), "apps", "backend");
const schema = readFileSync(join(backendRoot, "prisma", "schema.prisma"), "utf8");
const migration = readFileSync(
  join(
    backendRoot,
    "prisma",
    "migrations",
    "20260702213000_init_database_architecture",
    "migration.sql",
  ),
  "utf8",
);

describe("database schema architecture", () => {
  it("uses PostgreSQL UUID generation for every model primary key", () => {
    const modelCount = (schema.match(/^model\s+\w+\s+\{/gmu) ?? []).length;
    const uuidDefaultCount = (
      schema.match(/@id @default\(dbgenerated\("gen_random_uuid\(\)"\)\) @db\.Uuid/gmu) ?? []
    ).length;

    expect(uuidDefaultCount).toBe(modelCount);
    expect(migration).toContain('CREATE EXTENSION IF NOT EXISTS "pgcrypto";');
  });

  it("contains tenant-scoped uniqueness and performance indexes", () => {
    expect(schema).toContain("@@unique([tenantId, email])");
    expect(schema).toContain("@@unique([tenantId, invoiceNumber])");
    expect(schema).toContain("@@index([tenantId, status])");
    expect(schema).toContain("@@index([tenantId, createdAt])");
    expect(migration).toContain(
      'CREATE UNIQUE INDEX "invoices_tenant_id_invoice_number_key" ON "invoices"("tenant_id", "invoice_number");',
    );
  });

  it("keeps RBAC normalized through role-permission and user-role joins", () => {
    expect(schema).toContain("model RolePermission");
    expect(schema).toContain("model UserRole");
    expect(schema).toContain("@@unique([roleId, permissionId])");
    expect(schema).toContain("@@unique([tenantId, userId, roleId])");
  });
});
