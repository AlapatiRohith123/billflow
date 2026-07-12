import { RoleKey } from "@prisma/client";
import { Router, type Router as ExpressRouter } from "express";

import { PlatformController } from "#src/controllers/platform.controller.js";
import { authenticate } from "#src/middlewares/authentication.js";
import { authorize } from "#src/middlewares/authorization.js";
import { requireTenantContext } from "#src/middlewares/tenant-context.js";
import {
  changeSubscriptionRequestSchema,
  generateInvoiceRequestSchema,
  idParamsSchema,
  inviteUserRequestSchema,
  recordPaymentRequestSchema,
  subscribeRequestSchema,
  updateOrganizationRequestSchema,
  updateUserRequestSchema,
} from "#src/schemas/app.schema.js";
import { asyncHandler } from "#src/utils/async-handler.js";
import { validateRequest } from "#src/validators/request-validator.js";

export function createPlatformRouter(): ExpressRouter {
  const router = Router();
  const controller = new PlatformController();
  const adminRoles = [RoleKey.OWNER, RoleKey.ADMIN];
  const billingRoles = [RoleKey.OWNER, RoleKey.ADMIN, RoleKey.BILLING_MANAGER];

  router.use(authenticate, requireTenantContext);
  router.get("/dashboard", asyncHandler(controller.dashboard));
  router.get("/organization", asyncHandler(controller.getOrganization));
  router.patch(
    "/organization",
    authorize(adminRoles),
    validateRequest(updateOrganizationRequestSchema),
    asyncHandler(controller.updateOrganization),
  );
  router.get("/users", authorize(adminRoles), asyncHandler(controller.listUsers));
  router.post(
    "/users/invitations",
    authorize(adminRoles),
    validateRequest(inviteUserRequestSchema),
    asyncHandler(controller.inviteUser),
  );
  router.patch(
    "/users/:id",
    authorize(adminRoles),
    validateRequest(updateUserRequestSchema),
    asyncHandler(controller.updateUser),
  );
  router.delete(
    "/users/:id",
    authorize(adminRoles),
    validateRequest({ params: idParamsSchema }),
    asyncHandler(controller.removeUser),
  );
  router.get("/plans", asyncHandler(controller.listPlans));
  router.get("/subscriptions/active", asyncHandler(controller.getActiveSubscription));
  router.post(
    "/subscriptions",
    authorize(billingRoles),
    validateRequest(subscribeRequestSchema),
    asyncHandler(controller.subscribe),
  );
  router.patch(
    "/subscriptions/:id",
    authorize(billingRoles),
    validateRequest(changeSubscriptionRequestSchema),
    asyncHandler(controller.changeSubscription),
  );
  router.post(
    "/subscriptions/:id/cancel",
    authorize(billingRoles),
    validateRequest({ params: idParamsSchema }),
    asyncHandler(controller.cancelSubscription),
  );
  router.post(
    "/subscriptions/:id/renew",
    authorize(billingRoles),
    validateRequest({ params: idParamsSchema }),
    asyncHandler(controller.renewSubscription),
  );
  router.get("/invoices", asyncHandler(controller.listInvoices));
  router.get(
    "/invoices/:id",
    validateRequest({ params: idParamsSchema }),
    asyncHandler(controller.getInvoice),
  );
  router.post(
    "/invoices",
    authorize(billingRoles),
    validateRequest(generateInvoiceRequestSchema),
    asyncHandler(controller.generateInvoice),
  );
  router.get("/payments", asyncHandler(controller.listPayments));
  router.post(
    "/payments",
    authorize(billingRoles),
    validateRequest(recordPaymentRequestSchema),
    asyncHandler(controller.recordPayment),
  );
  router.get("/notifications", asyncHandler(controller.listNotifications));
  router.post(
    "/notifications/:id/read",
    validateRequest({ params: idParamsSchema }),
    asyncHandler(controller.markNotificationRead),
  );
  router.get("/audit-logs", authorize(adminRoles), asyncHandler(controller.listAuditLogs));

  return router;
}
