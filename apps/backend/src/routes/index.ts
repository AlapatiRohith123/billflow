import { Router, type Router as ExpressRouter } from "express";

import { API_VERSION } from "@billflow/shared";

import { createHealthRouter } from "@/routes/health.routes.js";
import { createAuthRouter } from "@/routes/auth.routes.js";
import { createPlatformRouter } from "@/routes/platform.routes.js";

export function createApiRouter(): ExpressRouter {
  const router = Router();

  router.use(`/api/${API_VERSION}/auth`, createAuthRouter());
  router.use(`/api/${API_VERSION}`, createPlatformRouter());
  router.use(`/api/${API_VERSION}/health`, createHealthRouter());

  return router;
}
