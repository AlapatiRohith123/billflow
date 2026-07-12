import type { RequestHandler } from "express";

import { AuthService } from "#src/services/auth.service.js";
import { sendSuccess } from "#src/utils/response.js";

type RegisterBody = Parameters<AuthService["registerOrganization"]>[0];
type LoginBody = Parameters<AuthService["login"]>[0];
type ForgotPasswordBody = Parameters<AuthService["forgotPassword"]>[0];
type ResetPasswordBody = Parameters<AuthService["resetPassword"]>[0];
type TokenBody = { refreshToken: string };
type VerifyEmailBody = { token: string };

export class AuthController {
  public constructor(private readonly authService = new AuthService()) {}

  public registerOrganization: RequestHandler = async (request, response) => {
    const result = await this.authService.registerOrganization(request.body as RegisterBody);

    sendSuccess(response, 201, { data: result });
  };

  public login: RequestHandler = async (request, response) => {
    const result = await this.authService.login(request.body as LoginBody, {
      ipAddress: request.ip,
      userAgent: request.header("user-agent"),
    });

    sendSuccess(response, 200, { data: result });
  };

  public refresh: RequestHandler = async (request, response) => {
    const result = await this.authService.refresh((request.body as TokenBody).refreshToken);

    sendSuccess(response, 200, { data: result });
  };

  public logout: RequestHandler = async (request, response) => {
    await this.authService.logout((request.body as TokenBody).refreshToken);

    sendSuccess(response, 200, { data: { loggedOut: true } });
  };

  public forgotPassword: RequestHandler = async (request, response) => {
    const result = await this.authService.forgotPassword(request.body as ForgotPasswordBody);

    sendSuccess(response, 200, { data: result });
  };

  public resetPassword: RequestHandler = async (request, response) => {
    await this.authService.resetPassword(request.body as ResetPasswordBody);

    sendSuccess(response, 200, { data: { passwordReset: true } });
  };

  public verifyEmail: RequestHandler = async (request, response) => {
    await this.authService.verifyEmail((request.body as VerifyEmailBody).token);

    sendSuccess(response, 200, { data: { emailVerified: true } });
  };
}
