import { toIsoTimestamp, type HealthStatus } from "@billflow/shared";

import { env } from "#src/config/environment.js";

export class HealthService {
  public getStatus(): HealthStatus {
    return {
      environment: env.NODE_ENV,
      service: "billflow-backend",
      status: "ok",
      timestamp: toIsoTimestamp(),
      version: env.APP_VERSION,
    };
  }
}
