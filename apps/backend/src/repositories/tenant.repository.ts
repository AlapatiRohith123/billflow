import type { Prisma, Tenant } from "@prisma/client";

import { prismaService } from "#src/database/prisma.js";
import { BaseRepository } from "#src/repositories/base.repository.js";
import type { RepositoryDelegate } from "#src/repositories/types/repository.types.js";

export class TenantRepository extends BaseRepository<
  Tenant,
  Prisma.TenantCreateInput,
  Prisma.TenantUpdateInput,
  Prisma.TenantWhereInput,
  Prisma.TenantOrderByWithRelationInput
> {
  public constructor(
    delegate: RepositoryDelegate<
      Tenant,
      Prisma.TenantCreateInput,
      Prisma.TenantUpdateInput,
      Prisma.TenantWhereInput,
      Prisma.TenantOrderByWithRelationInput
    > = prismaService.connection.tenant,
  ) {
    super(delegate);
  }

  public findBySlug(slug: string) {
    return this.findMany({ deletedAt: null, slug });
  }

  public findByEmail(email: string) {
    return this.findMany({ deletedAt: null, email });
  }
}
