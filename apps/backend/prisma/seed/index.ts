import { PrismaClient } from "@prisma/client";

import { seedPermissions } from "./permissions.js";
import { seedPlans } from "./plans.js";
import { seedRolePermissions } from "./role-permissions.js";
import { seedRoles } from "./roles.js";

const prisma = new PrismaClient();

async function main() {
  const roles = await seedRoles(prisma);
  const permissions = await seedPermissions(prisma);

  await seedRolePermissions(prisma, roles, permissions);
  await seedPlans(prisma);
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
