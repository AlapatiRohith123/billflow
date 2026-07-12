import { z } from "zod";

import { uuidSchema } from "#src/schemas/database/common.schema.js";

export const billingCycleSchema = z.enum(["MONTHLY", "YEARLY"]);
export const subscriptionStatusSchema = z.enum([
  "TRIALING",
  "ACTIVE",
  "PAST_DUE",
  "CANCELLED",
  "EXPIRED",
]);

export const createSubscriptionSchema = z.object({
  billingCycle: billingCycleSchema,
  cancelledAt: z.coerce.date().optional(),
  expiresAt: z.coerce.date().optional(),
  planId: uuidSchema,
  renewalDate: z.coerce.date().optional(),
  startedAt: z.coerce.date().optional(),
  status: subscriptionStatusSchema.default("TRIALING"),
  tenantId: uuidSchema,
  trialEnd: z.coerce.date().optional(),
});

export const updateSubscriptionSchema = createSubscriptionSchema.partial().omit({
  planId: true,
  tenantId: true,
});

export type CreateSubscriptionInput = z.infer<typeof createSubscriptionSchema>;
export type UpdateSubscriptionInput = z.infer<typeof updateSubscriptionSchema>;
