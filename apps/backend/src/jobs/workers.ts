import { Worker } from "bullmq";

import { env } from "#src/config/environment.js";
import { prismaService } from "#src/database/prisma.js";
import { logger } from "#src/logger/logger.js";

const redisUrl = new URL(env.REDIS_URL);

export const platformWorker = new Worker(
  "billflow-platform",
  async (job) => {
    if (job.name === "notification.payment-reminder") {
      const data = job.data as { invoiceId: string; tenantId: string };
      await prismaService.connection.notification.create({
        data: {
          message: "An invoice is due soon. Review payment status and follow up if needed.",
          tenantId: data.tenantId,
          title: "Payment reminder",
          type: "WARNING",
        },
      });
      return;
    }

    if (job.name === "notification.subscription-expiry") {
      const data = job.data as { subscriptionId: string; tenantId: string };
      await prismaService.connection.notification.create({
        data: {
          message: `Subscription ${data.subscriptionId} is approaching expiry.`,
          tenantId: data.tenantId,
          title: "Subscription expiry reminder",
          type: "INFO",
        },
      });
      return;
    }

    if (job.name === "invoice.generate") {
      const data = job.data as { subscriptionId: string; tenantId: string };
      const subscription = await prismaService.connection.tenantSubscription.findUnique({
        include: { plan: true, tenant: true },
        where: { id: data.subscriptionId, tenantId: data.tenantId },
      });

      if (!subscription) {
        return;
      }

      const amount =
        subscription.billingCycle === "MONTHLY"
          ? subscription.plan.monthlyPrice
          : subscription.plan.yearlyPrice;

      await prismaService.connection.invoice.create({
        data: {
          currency: subscription.tenant.currency,
          dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
          invoiceNumber: `INV-${Date.now()}`,
          items: {
            create: {
              description: `${subscription.plan.name} ${subscription.billingCycle.toLowerCase()} subscription`,
              quantity: 1,
              tenantId: data.tenantId,
              total: amount,
              unitPrice: amount,
            },
          },
          status: "OPEN",
          subscriptionId: subscription.id,
          subtotal: amount,
          tenantId: data.tenantId,
          total: amount,
        },
      });
    }
  },
  {
    connection: {
      host: redisUrl.hostname,
      password: redisUrl.password || undefined,
      port: Number(redisUrl.port || 6379),
      username: redisUrl.username || undefined,
    },
  },
);

platformWorker.on("failed", (job, error) => {
  logger.error({ error, jobId: job?.id, jobName: job?.name }, "Platform job failed");
});
