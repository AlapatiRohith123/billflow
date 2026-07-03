import { z } from "zod";

export const uuidSchema = z.uuid();

export const currencySchema = z
  .string()
  .length(3)
  .regex(/^[A-Z]{3}$/u);

export const emailSchema = z.email().max(320);

export const slugSchema = z
  .string()
  .min(2)
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/u);

export const decimalInputSchema = z.union([z.number().nonnegative(), z.string().regex(/^\d+(\.\d{1,2})?$/u)]);

export const metadataSchema = z.record(z.string(), z.unknown()).default({});
