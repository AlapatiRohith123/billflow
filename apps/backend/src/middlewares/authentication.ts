import type { RequestHandler } from "express";

import { ApiError } from "#src/utils/api-error.js";
import { verifyAccessToken } from "#src/utils/jwt.js";

export const authenticate: RequestHandler = (request, _response, next) => {
  const header = request.header("authorization");
  const token = header?.startsWith("Bearer ") ? header.slice("Bearer ".length) : undefined;

  if (!token) {
    next(
      new ApiError({
        code: "AUTHENTICATION_REQUIRED",
        message: "Authentication is required.",
        statusCode: 401,
      }),
    );
    return;
  }

  try {
    const payload = verifyAccessToken(token);

    if (payload.type !== "access") {
      throw new Error("Invalid token type");
    }

    request.principal = {
      email: payload.email,
      roles: payload.roles,
      tenantId: payload.tenantId,
      userId: payload.userId,
    };
    request.tenantId = payload.tenantId;
    next();
  } catch {
    next(
      new ApiError({
        code: "INVALID_ACCESS_TOKEN",
        message: "The access token is invalid or expired.",
        statusCode: 401,
      }),
    );
  }
};
