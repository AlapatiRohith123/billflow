import { Queue } from "bullmq";

import { env } from "#src/config/environment.js";

const redisUrl = new URL(env.REDIS_URL);

export const platformQueue = new Queue("billflow-platform", {
  connection: {
    host: redisUrl.hostname,
    password: redisUrl.password || undefined,
    port: Number(redisUrl.port || 6379),
    username: redisUrl.username || undefined,
  },
});

export type PlatformJob =
  | {
      name: "notification.payment-reminder";
      data: { invoiceId: string; tenantId: string };
    }
  | {
      name: "notification.subscription-expiry";
      data: { subscriptionId: string; tenantId: string };
    }
  | {
      name: "invoice.generate";
      data: { subscriptionId: string; tenantId: string };
    };

export function enqueuePlatformJob(job: PlatformJob) {
  return platformQueue.add(job.name, job.data, {
    attempts: 3,
    backoff: {
      delay: 5_000,
      type: "exponential",
    },
    removeOnComplete: 100,
    removeOnFail: 500,
  });
}
