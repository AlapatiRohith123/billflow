import { z } from "zod";

import {
  currencySchema,
  decimalInputSchema,
  emailSchema,
  uuidSchema,
} from "#src/schemas/database/common.schema.js";

export const idParamsSchema = z.object({ id: uuidSchema });

export const updateOrganizationRequestSchema = {
  body: z.object({
    currency: currencySchema.optional(),
    email: emailSchema.optional(),
    logo: z.string().max(2048).optional(),
    name: z.string().min(2).max(160).optional(),
    phone: z.string().max(40).optional(),
    timezone: z.string().min(1).max(80).optional(),
    website: z.string().max(2048).optional(),
  }),
};

export const inviteUserRequestSchema = {
  body: z.object({
    email: emailSchema,
    firstName: z.string().min(1).max(100),
    lastName: z.string().min(1).max(100),
    role: z.enum(["ADMIN", "BILLING_MANAGER", "MEMBER", "VIEWER"]),
  }),
};

export const updateUserRequestSchema = {
  body: z.object({
    firstName: z.string().min(1).max(100).optional(),
    lastName: z.string().min(1).max(100).optional(),
    phone: z.string().max(40).optional(),
    role: z.enum(["ADMIN", "BILLING_MANAGER", "MEMBER", "VIEWER"]).optional(),
    status: z.enum(["ACTIVE", "INVITED", "SUSPENDED", "DEACTIVATED"]).optional(),
  }),
  params: idParamsSchema,
};

export const subscribeRequestSchema = {
  body: z.object({
    billingCycle: z.enum(["MONTHLY", "YEARLY"]),
    planId: uuidSchema,
  }),
};

export const changeSubscriptionRequestSchema = {
  body: z.object({
    billingCycle: z.enum(["MONTHLY", "YEARLY"]).optional(),
    planId: uuidSchema.optional(),
  }),
  params: idParamsSchema,
};

export const generateInvoiceRequestSchema = {
  body: z.object({
    dueDate: z.coerce.date(),
    items: z.array(
      z.object({
        description: z.string().min(1).max(500),
        quantity: z.number().int().positive(),
        tax: decimalInputSchema.default(0),
        unitPrice: decimalInputSchema,
      }),
    ),
    subscriptionId: uuidSchema.optional(),
  }),
};

export const recordPaymentRequestSchema = {
  body: z.object({
    amount: decimalInputSchema,
    gateway: z.enum(["STRIPE", "PAYPAL", "RAZORPAY", "MANUAL"]).default("MANUAL"),
    gatewayTransactionId: z.string().max(255).optional(),
    invoiceId: uuidSchema,
  }),
};
