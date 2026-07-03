import type { PrismaClient } from "@prisma/client";

const permissionCatalog = [
  { action: "read", resource: "dashboard" },
  { action: "manage", resource: "organization" },
  { action: "manage", resource: "users" },
  { action: "manage", resource: "billing" },
  { action: "read", resource: "billing" },
  { action: "manage", resource: "invoices" },
  { action: "read", resource: "invoices" },
  { action: "manage", resource: "subscriptions" },
  { action: "read", resource: "subscriptions" },
  { action: "read", resource: "analytics" },
  { action: "manage", resource: "settings" },
] as const;

export async function seedPermissions(prisma: PrismaClient) {
  const permissions = await Promise.all(
    permissionCatalog.map((permission) =>
      prisma.permission.upsert({
        create: {
          ...permission,
          description: `${permission.action} ${permission.resource}`,
        },
        update: {
          description: `${permission.action} ${permission.resource}`,
        },
        where: {
          resource_action: permission,
        },
      }),
    ),
  );

  return permissions;
}
