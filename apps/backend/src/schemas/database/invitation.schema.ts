import { z } from "zod";

import { emailSchema, uuidSchema } from "#src/schemas/database/common.schema.js";

export const invitationStatusSchema = z.enum(["PENDING", "ACCEPTED", "EXPIRED", "REVOKED"]);

export const createInvitationSchema = z.object({
  email: emailSchema,
  expiresAt: z.coerce.date(),
  invitedById: uuidSchema.optional(),
  roleId: uuidSchema,
  status: invitationStatusSchema.default("PENDING"),
  tenantId: uuidSchema,
  tokenHash: z.string().min(32).max(255),
});

export const updateInvitationSchema = createInvitationSchema.partial().omit({
  tenantId: true,
  tokenHash: true,
});

export type CreateInvitationInput = z.infer<typeof createInvitationSchema>;
export type UpdateInvitationInput = z.infer<typeof updateInvitationSchema>;
