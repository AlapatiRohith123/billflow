import compression from "compression";
import cors from "cors";
import express, { type Express } from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";

import { corsOptions, rateLimitOptions } from "@/config/http.js";
import { globalErrorHandler } from "@/middlewares/error-handler.js";
import { notFoundHandler } from "@/middlewares/not-found.js";
import { requestContext } from "@/middlewares/request-context.js";
import { requestLogger } from "@/middlewares/request-logger.js";
import { createApiRouter } from "@/routes/index.js";

export class App {
  public readonly server: Express;

  public constructor() {
    this.server = express();
    this.configureMiddleware();
    this.configureRoutes();
    this.configureErrorHandling();
  }

  private configureMiddleware() {
    this.server.disable("x-powered-by");
    this.server.use(helmet());
    this.server.use(cors(corsOptions));
    this.server.use(compression());
    this.server.use(express.json({ limit: "1mb" }));
    this.server.use(express.urlencoded({ extended: true, limit: "1mb" }));
    this.server.use(requestContext);
    this.server.use(requestLogger);
    this.server.use(rateLimit(rateLimitOptions));
  }

  private configureRoutes() {
    this.server.use(createApiRouter());
  }

  private configureErrorHandling() {
    this.server.use(notFoundHandler);
    this.server.use(globalErrorHandler);
  }
}
