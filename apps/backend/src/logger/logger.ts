import pino from "pino";

import { env } from "@/config/environment.js";

export const logger = pino({
  level: env.LOG_LEVEL,
  redact: {
    paths: ["req.headers.authorization", "password", "token"],
    remove: true,
  },
});
