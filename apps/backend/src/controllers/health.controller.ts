import type { RequestHandler } from "express";

import type { HealthService } from "#src/services/health.service.js";
import { sendSuccess } from "#src/utils/response.js";

export class HealthController {
  public constructor(private readonly healthService: HealthService) {}

  public show: RequestHandler = (_request, response) => {
    sendSuccess(response, 200, {
      data: this.healthService.getStatus(),
    });
  };
}
