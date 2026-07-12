import { z } from "zod";

import {
  currencySchema,
  decimalInputSchema,
  uuidSchema,
} from "#src/schemas/database/common.schema.js";

export const paymentGatewaySchema = z.enum(["STRIPE", "PAYPAL", "RAZORPAY", "MANUAL"]);
export const paymentStatusSchema = z.enum([
  "PENDING",
  "SUCCEEDED",
  "FAILED",
  "REFUNDED",
  "CANCELLED",
]);

export const createPaymentSchema = z.object({
  amount: decimalInputSchema,
  currency: currencySchema.default("USD"),
  failureReason: z.string().max(5000).optional(),
  gateway: paymentGatewaySchema,
  gatewayTransactionId: z.string().max(255).optional(),
  invoiceId: uuidSchema,
  paidAt: z.coerce.date().optional(),
  status: paymentStatusSchema.default("PENDING"),
  tenantId: uuidSchema,
});

export const updatePaymentSchema = createPaymentSchema.partial().omit({
  invoiceId: true,
  tenantId: true,
});

export type CreatePaymentInput = z.infer<typeof createPaymentSchema>;
export type UpdatePaymentInput = z.infer<typeof updatePaymentSchema>;
