import { createServer } from "node:http";

import { env } from "@/config/environment.js";
import { prismaService } from "@/database/prisma.js";
import { redisConnectionManager } from "@/database/redis.js";
import { logger } from "@/logger/logger.js";
import { App } from "@/app.js";
import "@/jobs/workers.js";

const app = new App();
const server = createServer(app.server);

async function bootstrap() {
  await prismaService.connect();
  await redisConnectionManager.ping();

  server.listen(env.PORT, () => {
    logger.info({ port: env.PORT }, "BillFlow API started");
  });
}

function shutdown(signal: NodeJS.Signals) {
  logger.info({ signal }, "Shutting down BillFlow API");

  server.close((error) => {
    if (error) {
      logger.error({ error }, "HTTP server shutdown failed");
      process.exit(1);
    }

    void Promise.allSettled([prismaService.disconnect(), redisConnectionManager.disconnect()]).then(
      () => {
        process.exit(0);
      },
    );
  });
}

process.on("SIGTERM", (signal) => {
  void shutdown(signal);
});

process.on("SIGINT", (signal) => {
  void shutdown(signal);
});

bootstrap().catch((error) => {
  logger.fatal({ error }, "BillFlow API failed to start");
  process.exit(1);
});
