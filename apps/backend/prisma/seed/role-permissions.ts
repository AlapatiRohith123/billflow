import { RoleKey, type Permission, type PrismaClient, type Role } from "@prisma/client";

const grantsByRole: Record<RoleKey, Array<`${string}:${string}`>> = {
  [RoleKey.OWNER]: [
    "dashboard:read",
    "organization:manage",
    "users:manage",
    "billing:manage",
    "billing:read",
    "invoices:manage",
    "invoices:read",
    "subscriptions:manage",
    "subscriptions:read",
    "analytics:read",
    "settings:manage",
  ],
  [RoleKey.ADMIN]: [
    "dashboard:read",
    "organization:manage",
    "users:manage",
    "billing:read",
    "invoices:read",
    "subscriptions:read",
    "analytics:read",
    "settings:manage",
  ],
  [RoleKey.BILLING_MANAGER]: [
    "dashboard:read",
    "billing:manage",
    "billing:read",
    "invoices:manage",
    "invoices:read",
    "subscriptions:manage",
    "subscriptions:read",
    "analytics:read",
  ],
  [RoleKey.MEMBER]: [
    "dashboard:read",
    "billing:read",
    "invoices:read",
    "subscriptions:read",
    "analytics:read",
  ],
  [RoleKey.SUPPORT]: [
    "dashboard:read",
    "billing:read",
    "invoices:read",
    "subscriptions:read",
    "analytics:read",
  ],
  [RoleKey.VIEWER]: [
    "dashboard:read",
    "billing:read",
    "invoices:read",
    "subscriptions:read",
    "analytics:read",
  ],
};

export async function seedRolePermissions(
  prisma: PrismaClient,
  roles: Role[],
  permissions: Permission[],
) {
  const roleByKey = new Map(roles.map((role) => [role.key, role]));
  const permissionByGrant = new Map(
    permissions.map((permission) => [`${permission.resource}:${permission.action}`, permission]),
  );
  const grants = Object.entries(grantsByRole).flatMap(([roleKey, grantKeys]) => {
    const role = roleByKey.get(roleKey as RoleKey);

    if (!role) {
      return [];
    }

    return grantKeys.flatMap((grantKey) => {
      const permission = permissionByGrant.get(grantKey);

      if (!permission) {
        return [];
      }

      return [{ permissionId: permission.id, roleId: role.id }];
    });
  });

  await Promise.all(
    grants.map((grant) =>
      prisma.rolePermission.upsert({
        create: grant,
        update: {},
        where: {
          roleId_permissionId: grant,
        },
      }),
    ),
  );
}
