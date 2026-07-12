import type { RequestHandler } from "express";

import { ApiError } from "#src/utils/api-error.js";

export const requireTenantContext: RequestHandler = (request, _response, next) => {
  if (!request.tenantId) {
    next(
      new ApiError({
        code: "TENANT_CONTEXT_REQUIRED",
        message: "Tenant context is required.",
        statusCode: 400,
      }),
    );
    return;
  }

  next();
};
