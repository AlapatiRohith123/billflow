import { z } from "zod";

import { decimalInputSchema, metadataSchema } from "#src/schemas/database/common.schema.js";

export const planStatusSchema = z.enum(["ACTIVE", "ARCHIVED", "DRAFT"]);

export const createPlanSchema = z.object({
  description: z.string().max(5000).optional(),
  features: metadataSchema,
  maxInvoices: z.number().int().positive(),
  maxStorage: z.number().int().positive(),
  maxUsers: z.number().int().positive(),
  monthlyPrice: decimalInputSchema,
  name: z.string().min(2).max(120),
  status: planStatusSchema.default("DRAFT"),
  yearlyPrice: decimalInputSchema,
});

export const updatePlanSchema = createPlanSchema.partial();

export type CreatePlanInput = z.infer<typeof createPlanSchema>;
export type UpdatePlanInput = z.infer<typeof updatePlanSchema>;
