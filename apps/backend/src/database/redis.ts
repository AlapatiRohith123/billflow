import { Redis } from "ioredis";

import { env } from "#src/config/environment.js";
import { logger } from "#src/logger/logger.js";

class RedisConnectionManager {
  private client?: Redis;

  public get connection() {
    if (!this.client) {
      this.client = new Redis(env.REDIS_URL, {
        enableReadyCheck: true,
        maxRetriesPerRequest: null,
      });

      this.client.on("connect", () => logger.info("Redis connection established"));
      this.client.on("error", (error: Error) => logger.error({ error }, "Redis connection error"));
    }

    return this.client;
  }

  public ping() {
    return this.connection.ping();
  }

  public async disconnect() {
    if (this.client) {
      await this.client.quit();
    }
  }
}

export const redisConnectionManager = new RedisConnectionManager();
