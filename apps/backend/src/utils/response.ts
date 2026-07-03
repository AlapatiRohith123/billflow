import type { Response } from "express";

import type { ApiFailure, ApiSuccess } from "@billflow/shared";

const getRequestId = (response: Response) => String(response.locals.requestId);

export function sendSuccess<TData>(
  response: Response,
  statusCode: number,
  payload: Omit<ApiSuccess<TData>, "requestId" | "success">,
) {
  return response.status(statusCode).json({
    ...payload,
    requestId: getRequestId(response),
    success: true,
  } satisfies ApiSuccess<TData>);
}

export function sendFailure(
  response: Response,
  statusCode: number,
  payload: Omit<ApiFailure, "requestId" | "success">,
) {
  return response.status(statusCode).json({
    ...payload,
    requestId: getRequestId(response),
    success: false,
  } satisfies ApiFailure);
}
