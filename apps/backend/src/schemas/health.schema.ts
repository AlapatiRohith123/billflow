import { z } from "zod";

export const healthResponseSchema = z.object({
  environment: z.string(),
  service: z.literal("billflow-backend"),
  status: z.literal("ok"),
  timestamp: z.string(),
  version: z.string(),
});
