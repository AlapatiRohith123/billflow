import type { Payment, Prisma } from "@prisma/client";

import { prismaService } from "#src/database/prisma.js";
import { BaseRepository } from "#src/repositories/base.repository.js";
import type { RepositoryDelegate } from "#src/repositories/types/repository.types.js";

export class PaymentRepository extends BaseRepository<
  Payment,
  Prisma.PaymentCreateInput,
  Prisma.PaymentUpdateInput,
  Prisma.PaymentWhereInput,
  Prisma.PaymentOrderByWithRelationInput
> {
  public constructor(
    delegate: RepositoryDelegate<
      Payment,
      Prisma.PaymentCreateInput,
      Prisma.PaymentUpdateInput,
      Prisma.PaymentWhereInput,
      Prisma.PaymentOrderByWithRelationInput
    > = prismaService.connection.payment,
  ) {
    super(delegate);
  }

  public findByGatewayTransaction(gateway: Payment["gateway"], gatewayTransactionId: string) {
    return this.findMany({ gateway, gatewayTransactionId });
  }
}
