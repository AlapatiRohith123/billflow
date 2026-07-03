import type { RequestHandler } from "express";

import { ApiError } from "@/utils/api-error.js";

export const notFoundHandler: RequestHandler = (request, _response, next) => {
  next(
    new ApiError({
      code: "ROUTE_NOT_FOUND",
      message: `Route ${request.method} ${request.originalUrl} was not found.`,
      statusCode: 404,
    }),
  );
};
