import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";

import { env } from "#src/config/environment.js";
import { logger } from "#src/logger/logger.js";
import { ApiError } from "#src/utils/api-error.js";
import { sendFailure } from "#src/utils/response.js";

export const globalErrorHandler: ErrorRequestHandler = (error, _request, response, _next) => {
  void _next;

  if (error instanceof ApiError) {
    sendFailure(response, error.statusCode, {
      error: {
        code: error.code,
        details: error.details,
        message: error.message,
      },
    });
    return;
  }

  if (error instanceof ZodError) {
    sendFailure(response, 400, {
      error: {
        code: "VALIDATION_ERROR",
        details: error.flatten(),
        message: "Request validation failed.",
      },
    });
    return;
  }

  logger.error({ error }, "Unhandled application error");

  sendFailure(response, 500, {
    error: {
      code: "INTERNAL_SERVER_ERROR",
      details: env.NODE_ENV === "production" ? undefined : { message: String(error) },
      message: "An unexpected error occurred.",
    },
  });
};
