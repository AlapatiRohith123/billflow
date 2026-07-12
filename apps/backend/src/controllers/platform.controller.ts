import type { RequestHandler } from "express";

import { PlatformService } from "#src/services/platform.service.js";
import { ApiError } from "#src/utils/api-error.js";
import { sendSuccess } from "#src/utils/response.js";

const getIdParam = (request: Parameters<RequestHandler>[0]) => {
  const id = request.params.id;

  if (typeof id !== "string") {
    throw new ApiError({
      code: "ROUTE_PARAMETER_REQUIRED",
      message: "A route id parameter is required.",
      statusCode: 400,
    });
  }

  return id;
};

const requirePrincipal = (request: Parameters<RequestHandler>[0]) => {
  if (!request.principal) {
    throw new ApiError({
      code: "AUTHENTICATION_REQUIRED",
      message: "Authentication is required.",
      statusCode: 401,
    });
  }

  return request.principal;
};

export class PlatformController {
  public constructor(private readonly platformService = new PlatformService()) {}

  public dashboard: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, { data: await this.platformService.dashboard(principal.tenantId) });
  };

  public getOrganization: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, {
      data: await this.platformService.getOrganization(principal.tenantId),
    });
  };

  public updateOrganization: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, {
      data: await this.platformService.updateOrganization(
        principal.tenantId,
        principal.userId,
        request.body as Record<string, unknown>,
      ),
    });
  };

  public listUsers: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, { data: await this.platformService.listUsers(principal.tenantId) });
  };

  public inviteUser: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 201, {
      data: await this.platformService.inviteUser(
        principal.tenantId,
        principal.userId,
        request.body as Parameters<PlatformService["inviteUser"]>[2],
      ),
    });
  };

  public updateUser: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, {
      data: await this.platformService.updateUser(
        principal.tenantId,
        principal.userId,
        getIdParam(request),
        request.body as Record<string, unknown>,
      ),
    });
  };

  public removeUser: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, {
      data: await this.platformService.removeUser(
        principal.tenantId,
        principal.userId,
        getIdParam(request),
      ),
    });
  };

  public listPlans: RequestHandler = async (_request, response) => {
    sendSuccess(response, 200, { data: await this.platformService.listPlans() });
  };

  public getActiveSubscription: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, {
      data: await this.platformService.getActiveSubscription(principal.tenantId),
    });
  };

  public subscribe: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 201, {
      data: await this.platformService.subscribe(
        principal.tenantId,
        principal.userId,
        request.body as Parameters<PlatformService["subscribe"]>[2],
      ),
    });
  };

  public changeSubscription: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, {
      data: await this.platformService.changeSubscription(
        principal.tenantId,
        principal.userId,
        getIdParam(request),
        request.body as Parameters<PlatformService["changeSubscription"]>[3],
      ),
    });
  };

  public cancelSubscription: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, {
      data: await this.platformService.cancelSubscription(principal.tenantId, getIdParam(request)),
    });
  };

  public renewSubscription: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, {
      data: await this.platformService.renewSubscription(principal.tenantId, getIdParam(request)),
    });
  };

  public listInvoices: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, {
      data: await this.platformService.listInvoices(principal.tenantId),
    });
  };

  public getInvoice: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, {
      data: await this.platformService.getInvoice(principal.tenantId, getIdParam(request)),
    });
  };

  public generateInvoice: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 201, {
      data: await this.platformService.generateInvoice(
        principal.tenantId,
        request.body as Parameters<PlatformService["generateInvoice"]>[1],
      ),
    });
  };

  public listPayments: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, {
      data: await this.platformService.listPayments(principal.tenantId),
    });
  };

  public recordPayment: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 201, {
      data: await this.platformService.recordPayment(
        principal.tenantId,
        request.body as Parameters<PlatformService["recordPayment"]>[1],
      ),
    });
  };

  public listNotifications: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, {
      data: await this.platformService.listNotifications(principal.tenantId, principal.userId),
    });
  };

  public markNotificationRead: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, {
      data: await this.platformService.markNotificationRead(
        principal.tenantId,
        getIdParam(request),
      ),
    });
  };

  public listAuditLogs: RequestHandler = async (request, response) => {
    const principal = requirePrincipal(request);

    sendSuccess(response, 200, {
      data: await this.platformService.listAuditLogs(principal.tenantId),
    });
  };
}
