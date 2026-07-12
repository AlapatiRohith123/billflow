import { Router, type Router as ExpressRouter } from "express";

import { HealthController } from "#src/controllers/health.controller.js";
import { HealthService } from "#src/services/health.service.js";

export function createHealthRouter(): ExpressRouter {
  const router = Router();
  const controller = new HealthController(new HealthService());

  router.get("/", controller.show);

  return router;
}
