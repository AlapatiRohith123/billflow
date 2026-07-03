import { randomUUID } from "node:crypto";

import type { NextFunction, Request, Response } from "express";

import { REQUEST_ID_HEADER } from "@billflow/shared";

export function requestContext(request: Request, response: Response, next: NextFunction) {
  const incomingRequestId = request.header(REQUEST_ID_HEADER);
  const requestId = incomingRequestId?.trim() || randomUUID();

  response.locals.requestId = requestId;
  response.setHeader(REQUEST_ID_HEADER, requestId);

  next();
}
