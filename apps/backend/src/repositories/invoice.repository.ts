import type { Invoice, Prisma } from "@prisma/client";

import { prismaService } from "@/database/prisma.js";
import { BaseRepository } from "@/repositories/base.repository.js";
import type { RepositoryDelegate } from "@/repositories/types/repository.types.js";

export class InvoiceRepository extends BaseRepository<
  Invoice,
  Prisma.InvoiceCreateInput,
  Prisma.InvoiceUpdateInput,
  Prisma.InvoiceWhereInput,
  Prisma.InvoiceOrderByWithRelationInput
> {
  public constructor(
    delegate: RepositoryDelegate<
      Invoice,
      Prisma.InvoiceCreateInput,
      Prisma.InvoiceUpdateInput,
      Prisma.InvoiceWhereInput,
      Prisma.InvoiceOrderByWithRelationInput
    > = prismaService.connection.invoice,
  ) {
    super(delegate);
  }

  public findByTenantInvoiceNumber(tenantId: string, invoiceNumber: string) {
    return this.findMany({ deletedAt: null, invoiceNumber, tenantId });
  }
}
