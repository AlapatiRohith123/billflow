import { prismaService } from "#src/database/prisma.js";

export type DatabaseHealthStatus = {
  connected: boolean;
  latencyMs: number;
};

export class DatabaseConnectionManager {
  public async connect() {
    await prismaService.connect();
  }

  public async disconnect() {
    await prismaService.disconnect();
  }

  public async healthCheck(): Promise<DatabaseHealthStatus> {
    const startedAt = performance.now();

    await prismaService.connection.$queryRaw`SELECT 1`;

    return {
      connected: true,
      latencyMs: Math.round(performance.now() - startedAt),
    };
  }
}

export const databaseConnectionManager = new DatabaseConnectionManager();
