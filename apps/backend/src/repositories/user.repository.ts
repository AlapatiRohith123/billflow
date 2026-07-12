import type { Prisma, User } from "@prisma/client";

import { prismaService } from "#src/database/prisma.js";
import { BaseRepository } from "#src/repositories/base.repository.js";
import type { RepositoryDelegate } from "#src/repositories/types/repository.types.js";

export class UserRepository extends BaseRepository<
  User,
  Prisma.UserCreateInput,
  Prisma.UserUpdateInput,
  Prisma.UserWhereInput,
  Prisma.UserOrderByWithRelationInput
> {
  public constructor(
    delegate: RepositoryDelegate<
      User,
      Prisma.UserCreateInput,
      Prisma.UserUpdateInput,
      Prisma.UserWhereInput,
      Prisma.UserOrderByWithRelationInput
    > = prismaService.connection.user,
  ) {
    super(delegate);
  }

  public findByTenantEmail(tenantId: string, email: string) {
    return this.findMany({ deletedAt: null, email, tenantId });
  }

  public findActiveByTenant(tenantId: string) {
    return this.findMany({ deletedAt: null, status: "ACTIVE", tenantId });
  }
}
