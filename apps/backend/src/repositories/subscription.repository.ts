import type { Prisma, TenantSubscription } from "@prisma/client";

import { prismaService } from "#src/database/prisma.js";
import { BaseRepository } from "#src/repositories/base.repository.js";
import type { RepositoryDelegate } from "#src/repositories/types/repository.types.js";

export class SubscriptionRepository extends BaseRepository<
  TenantSubscription,
  Prisma.TenantSubscriptionCreateInput,
  Prisma.TenantSubscriptionUpdateInput,
  Prisma.TenantSubscriptionWhereInput,
  Prisma.TenantSubscriptionOrderByWithRelationInput
> {
  public constructor(
    delegate: RepositoryDelegate<
      TenantSubscription,
      Prisma.TenantSubscriptionCreateInput,
      Prisma.TenantSubscriptionUpdateInput,
      Prisma.TenantSubscriptionWhereInput,
      Prisma.TenantSubscriptionOrderByWithRelationInput
    > = prismaService.connection.tenantSubscription,
  ) {
    super(delegate);
  }

  public findActiveForTenant(tenantId: string) {
    return this.findMany({ deletedAt: null, status: { in: ["ACTIVE", "TRIALING"] }, tenantId });
  }
}
