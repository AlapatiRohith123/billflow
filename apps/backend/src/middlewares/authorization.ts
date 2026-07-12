import type { RoleKey } from "@prisma/client";
import type { RequestHandler } from "express";

import { ApiError } from "#src/utils/api-error.js";

export function authorize(roles: RoleKey[]): RequestHandler {
  return (request, _response, next) => {
    const principal = request.principal;

    if (!principal) {
      next(
        new ApiError({
          code: "AUTHENTICATION_REQUIRED",
          message: "Authentication is required.",
          statusCode: 401,
        }),
      );
      return;
    }

    if (!principal.roles.some((role) => roles.includes(role))) {
      next(
        new ApiError({
          code: "AUTHORIZATION_FAILED",
          message: "You do not have permission to perform this action.",
          statusCode: 403,
        }),
      );
      return;
    }

    next();
  };
}
