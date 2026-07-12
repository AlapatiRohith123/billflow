import { z } from "zod";

import { emailSchema, slugSchema } from "#src/schemas/database/common.schema.js";

export const registerOrganizationSchema = {
  body: z.object({
    currency: z.string().length(3).default("USD"),
    email: emailSchema,
    firstName: z.string().min(1).max(100),
    lastName: z.string().min(1).max(100),
    organizationName: z.string().min(2).max(160),
    password: z.string().min(10).max(128),
    slug: slugSchema,
    timezone: z.string().min(1).max(80).default("UTC"),
  }),
};

export const loginSchema = {
  body: z.object({
    email: emailSchema,
    password: z.string().min(1).max(128),
    tenantSlug: slugSchema,
  }),
};

export const refreshTokenSchema = {
  body: z.object({
    refreshToken: z.string().min(1),
  }),
};

export const forgotPasswordSchema = {
  body: z.object({
    email: emailSchema,
    tenantSlug: slugSchema,
  }),
};

export const resetPasswordSchema = {
  body: z.object({
    password: z.string().min(10).max(128),
    token: z.string().min(1),
  }),
};

export const verifyEmailSchema = {
  body: z.object({
    token: z.string().min(1),
  }),
};
