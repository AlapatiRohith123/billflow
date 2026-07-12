import type { Plan, Prisma } from "@prisma/client";

import { prismaService } from "#src/database/prisma.js";
import { BaseRepository } from "#src/repositories/base.repository.js";
import type { RepositoryDelegate } from "#src/repositories/types/repository.types.js";

export class PlanRepository extends BaseRepository<
  Plan,
  Prisma.PlanCreateInput,
  Prisma.PlanUpdateInput,
  Prisma.PlanWhereInput,
  Prisma.PlanOrderByWithRelationInput
> {
  public constructor(
    delegate: RepositoryDelegate<
      Plan,
      Prisma.PlanCreateInput,
      Prisma.PlanUpdateInput,
      Prisma.PlanWhereInput,
      Prisma.PlanOrderByWithRelationInput
    > = prismaService.connection.plan,
  ) {
    super(delegate);
  }

  public findActivePlans() {
    return this.findMany({ deletedAt: null, status: "ACTIVE" }, { monthlyPrice: "asc" });
  }
}
