import type { Prisma } from "@prisma/client";

import { prismaService } from "@/database/prisma.js";

export type PrismaTransactionClient = Prisma.TransactionClient;

export function runInTransaction<TResult>(
  handler: (transaction: PrismaTransactionClient) => Promise<TResult>,
) {
  return prismaService.connection.$transaction(handler);
}
