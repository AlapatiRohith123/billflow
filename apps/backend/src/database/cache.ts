import { redisConnectionManager } from "#src/database/redis.js";

export class CacheService {
  public async get<TValue>(key: string): Promise<TValue | null> {
    const value = await redisConnectionManager.connection.get(key);

    return value ? (JSON.parse(value) as TValue) : null;
  }

  public async set<TValue>(key: string, value: TValue, ttlSeconds: number) {
    await redisConnectionManager.connection.set(key, JSON.stringify(value), "EX", ttlSeconds);
  }

  public async delete(key: string) {
    await redisConnectionManager.connection.del(key);
  }
}

export const cacheService = new CacheService();
