import { z } from "zod";

import {
  currencySchema,
  decimalInputSchema,
  uuidSchema,
} from "#src/schemas/database/common.schema.js";

export const invoiceStatusSchema = z.enum([
  "DRAFT",
  "OPEN",
  "PAID",
  "VOID",
  "OVERDUE",
  "UNCOLLECTIBLE",
]);

export const invoiceItemSchema = z.object({
  description: z.string().min(1).max(500),
  discount: decimalInputSchema.default(0),
  quantity: z.number().int().positive(),
  tax: decimalInputSchema.default(0),
  total: decimalInputSchema,
  unitPrice: decimalInputSchema,
});

export const createInvoiceSchema = z.object({
  currency: currencySchema.default("USD"),
  discount: decimalInputSchema.default(0),
  dueDate: z.coerce.date(),
  invoiceNumber: z.string().min(1).max(80),
  items: z.array(invoiceItemSchema).min(1).optional(),
  status: invoiceStatusSchema.default("DRAFT"),
  subscriptionId: uuidSchema.optional(),
  subtotal: decimalInputSchema,
  tax: decimalInputSchema.default(0),
  tenantId: uuidSchema,
  total: decimalInputSchema,
});

export const updateInvoiceSchema = createInvoiceSchema.partial().omit({ tenantId: true });

export type CreateInvoiceInput = z.infer<typeof createInvoiceSchema>;
export type UpdateInvoiceInput = z.infer<typeof updateInvoiceSchema>;
