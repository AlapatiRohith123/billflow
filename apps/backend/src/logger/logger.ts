import pino from "pino";

import { env } from "#src/config/environment.js";

export const logger = pino({
  level: env.LOG_LEVEL,
  redact: {
    paths: ["req.headers.authorization", "password", "token"],
    remove: true,
  },
});
