import { z } from "zod";

import { currencySchema, emailSchema, slugSchema } from "#src/schemas/database/common.schema.js";

export const tenantStatusSchema = z.enum(["ACTIVE", "SUSPENDED", "PENDING", "CANCELLED"]);

export const createTenantSchema = z.object({
  currency: currencySchema.default("USD"),
  email: emailSchema,
  logo: z.url().max(2048).optional(),
  name: z.string().min(2).max(160),
  phone: z.string().max(40).optional(),
  slug: slugSchema,
  status: tenantStatusSchema.default("PENDING"),
  timezone: z.string().min(1).max(80).default("UTC"),
  website: z.url().max(2048).optional(),
});

export const updateTenantSchema = createTenantSchema.partial();

export type CreateTenantInput = z.infer<typeof createTenantSchema>;
export type UpdateTenantInput = z.infer<typeof updateTenantSchema>;
