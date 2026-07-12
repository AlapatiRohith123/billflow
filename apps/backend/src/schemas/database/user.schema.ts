import { z } from "zod";

import { emailSchema, uuidSchema } from "#src/schemas/database/common.schema.js";

export const userStatusSchema = z.enum(["ACTIVE", "INVITED", "SUSPENDED", "DEACTIVATED"]);

export const createUserSchema = z.object({
  avatar: z.url().max(2048).optional(),
  email: emailSchema,
  emailVerified: z.boolean().default(false),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  passwordHash: z.string().min(60).max(255),
  phone: z.string().max(40).optional(),
  status: userStatusSchema.default("INVITED"),
  tenantId: uuidSchema,
});

export const updateUserSchema = createUserSchema.partial().omit({ tenantId: true });

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
