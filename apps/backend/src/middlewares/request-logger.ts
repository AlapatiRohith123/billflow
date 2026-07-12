import type { Request, RequestHandler, Response } from "express";
import { pinoHttp } from "pino-http";

import { logger } from "#src/logger/logger.js";

export const requestLogger: RequestHandler = pinoHttp({
  logger,
  customProps: (_request: Request, response: Response) => ({
    requestId: String(response.locals.requestId),
  }),
});
