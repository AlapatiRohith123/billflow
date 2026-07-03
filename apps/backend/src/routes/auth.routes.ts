import { Router, type Router as ExpressRouter } from "express";

import { AuthController } from "@/controllers/auth.controller.js";
import {
  forgotPasswordSchema,
  loginSchema,
  refreshTokenSchema,
  registerOrganizationSchema,
  resetPasswordSchema,
  verifyEmailSchema,
} from "@/schemas/auth.schema.js";
import { asyncHandler } from "@/utils/async-handler.js";
import { validateRequest } from "@/validators/request-validator.js";

export function createAuthRouter(): ExpressRouter {
  const router = Router();
  const controller = new AuthController();

  router.post(
    "/register",
    validateRequest(registerOrganizationSchema),
    asyncHandler(controller.registerOrganization),
  );
  router.post("/login", validateRequest(loginSchema), asyncHandler(controller.login));
  router.post("/refresh", validateRequest(refreshTokenSchema), asyncHandler(controller.refresh));
  router.post("/logout", validateRequest(refreshTokenSchema), asyncHandler(controller.logout));
  router.post(
    "/forgot-password",
    validateRequest(forgotPasswordSchema),
    asyncHandler(controller.forgotPassword),
  );
  router.post(
    "/reset-password",
    validateRequest(resetPasswordSchema),
    asyncHandler(controller.resetPassword),
  );
  router.post(
    "/verify-email",
    validateRequest(verifyEmailSchema),
    asyncHandler(controller.verifyEmail),
  );

  return router;
}
