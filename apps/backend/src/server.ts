import { createServer } from "node:http";

import { env } from "#src/config/environment.js";
import { prismaService } from "#src/database/prisma.js";
import { redisConnectionManager } from "#src/database/redis.js";
import { logger } from "#src/logger/logger.js";
import { App } from "#src/app.js";
import "#src/jobs/workers.js";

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
