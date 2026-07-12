import { Router, type Router as ExpressRouter } from "express";

import { API_VERSION } from "@billflow/shared";

import { createHealthRouter } from "#src/routes/health.routes.js";
import { createAuthRouter } from "#src/routes/auth.routes.js";
import { createPlatformRouter } from "#src/routes/platform.routes.js";

export function createApiRouter(): ExpressRouter {
  const router = Router();

  router.use(`/api/${API_VERSION}/auth`, createAuthRouter());
  router.use(`/api/${API_VERSION}/health`, createHealthRouter());
  router.use(`/api/${API_VERSION}`, createPlatformRouter());

  return router;
}
