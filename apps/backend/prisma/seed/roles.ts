import { RoleKey, type PrismaClient } from "@prisma/client";

const roleCatalog = [
  {
    description: "Full tenant ownership, billing, security, and user administration.",
    key: RoleKey.OWNER,
    name: "Owner",
  },
  {
    description: "Administrative access to tenant settings, users, and operational workflows.",
    key: RoleKey.ADMIN,
    name: "Admin",
  },
  {
    description: "Billing, invoice, payment, and subscription operations.",
    key: RoleKey.BILLING_MANAGER,
    name: "BillingManager",
  },
  {
    description: "Standard member access to core tenant billing information.",
    key: RoleKey.MEMBER,
    name: "Member",
  },
  {
    description: "Customer and operational support visibility.",
    key: RoleKey.SUPPORT,
    name: "Support",
  },
  {
    description: "Read-only access to tenant information.",
    key: RoleKey.VIEWER,
    name: "Viewer",
  },
] as const;

export async function seedRoles(prisma: PrismaClient) {
  const roles = await Promise.all(
    roleCatalog.map((role) =>
      prisma.role.upsert({
        create: {
          ...role,
          isSystem: true,
        },
        update: {
          description: role.description,
          isSystem: true,
          name: role.name,
        },
        where: {
          key: role.key,
        },
      }),
    ),
  );

  return roles;
}
