import type { CorsOptions } from "cors";
import type { Options as RateLimitOptions } from "express-rate-limit";

import { env } from "#src/config/environment.js";

export const corsOptions: CorsOptions = {
  credentials: true,
  origin: env.CORS_ORIGIN,
};

export const rateLimitOptions: Partial<RateLimitOptions> = {
  limit: env.RATE_LIMIT_MAX,
  standardHeaders: "draft-8",
  windowMs: env.RATE_LIMIT_WINDOW_MS,
};
