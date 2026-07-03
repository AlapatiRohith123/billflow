import { PrismaClient } from "@prisma/client";

const createPrismaClient = () =>
  new PrismaClient({
    log: ["error", "warn"],
  });

export type BillFlowPrismaClient = ReturnType<typeof createPrismaClient>;

class PrismaService {
  private client?: BillFlowPrismaClient;

  public get connection() {
    if (!this.client) {
      this.client = createPrismaClient();
    }

    return this.client;
  }

  public async connect() {
    await this.connection.$connect();
  }

  public async disconnect() {
    if (this.client) {
      await this.client.$disconnect();
    }
  }
}

export const prismaService = new PrismaService();
