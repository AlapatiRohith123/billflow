import { env } from "#src/config/environment.js";
import { prismaService } from "#src/database/prisma.js";
import { AuditService } from "#src/services/audit.service.js";
import { ApiError } from "#src/utils/api-error.js";
import { createOpaqueToken, hashPassword, hashToken, verifyPassword } from "#src/utils/crypto.js";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "#src/utils/jwt.js";

const addDays = (date: Date, days: number) => new Date(date.getTime() + days * 24 * 60 * 60 * 1000);

type RequestMetadata = {
  ipAddress?: string;
  userAgent?: string;
};

export class AuthService {
  public constructor(private readonly auditService = new AuditService()) {}

  public async registerOrganization(input: {
    currency: string;
    email: string;
    firstName: string;
    lastName: string;
    organizationName: string;
    password: string;
    slug: string;
    timezone: string;
  }) {
    const passwordHash = await hashPassword(input.password);
    const verificationToken = createOpaqueToken();

    const result = await prismaService.connection.$transaction(async (transaction) => {
      const ownerRole = await transaction.role.findUniqueOrThrow({ where: { key: "OWNER" } });
      const tenant = await transaction.tenant.create({
        data: {
          currency: input.currency,
          email: input.email,
          name: input.organizationName,
          slug: input.slug,
          status: "ACTIVE",
          timezone: input.timezone,
          organizationSettings: {
            create: {
              currency: input.currency,
              timezone: input.timezone,
            },
          },
        },
      });
      const user = await transaction.user.create({
        data: {
          email: input.email,
          firstName: input.firstName,
          lastName: input.lastName,
          passwordHash,
          status: "ACTIVE",
          tenantId: tenant.id,
          roles: {
            create: {
              roleId: ownerRole.id,
              tenantId: tenant.id,
            },
          },
        },
      });

      await transaction.emailVerificationToken.create({
        data: {
          expiresAt: addDays(new Date(), 2),
          tenantId: tenant.id,
          tokenHash: hashToken(verificationToken),
          userId: user.id,
        },
      });

      return { tenant, user };
    });

    const tokens = await this.issueTokens(result.user.id, result.tenant.id);

    return {
      ...tokens,
      emailVerificationToken: verificationToken,
      tenant: result.tenant,
      user: this.sanitizeUser(result.user),
    };
  }

  public async login(
    input: { email: string; password: string; tenantSlug: string },
    metadata: RequestMetadata,
  ) {
    const tenant = await prismaService.connection.tenant.findUnique({
      where: { slug: input.tenantSlug },
    });

    if (!tenant || tenant.deletedAt || tenant.status !== "ACTIVE") {
      throw new ApiError({
        code: "INVALID_LOGIN",
        message: "Invalid email or password.",
        statusCode: 401,
      });
    }

    const user = await prismaService.connection.user.findUnique({
      include: { roles: { include: { role: true } } },
      where: { tenantId_email: { email: input.email, tenantId: tenant.id } },
    });

    if (!user || user.deletedAt || !(await verifyPassword(input.password, user.passwordHash))) {
      throw new ApiError({
        code: "INVALID_LOGIN",
        message: "Invalid email or password.",
        statusCode: 401,
      });
    }

    await prismaService.connection.user.update({
      data: { lastLogin: new Date() },
      where: { id: user.id },
    });
    await this.auditService.record({
      action: "auth.login",
      actorId: user.id,
      entity: "User",
      entityId: user.id,
      ipAddress: metadata.ipAddress,
      tenantId: tenant.id,
      userAgent: metadata.userAgent,
    });

    return {
      ...(await this.issueTokens(user.id, tenant.id)),
      tenant,
      user: this.sanitizeUser(user),
    };
  }

  public async refresh(refreshToken: string) {
    const payload = verifyRefreshToken(refreshToken);
    const token = await prismaService.connection.refreshToken.findUnique({
      where: { id: payload.tokenId },
    });

    if (!token || token.revokedAt || token.expiresAt < new Date()) {
      throw new ApiError({
        code: "INVALID_REFRESH_TOKEN",
        message: "Refresh token is invalid.",
        statusCode: 401,
      });
    }

    return this.issueTokens(payload.userId, payload.tenantId);
  }

  public async logout(refreshToken: string) {
    const payload = verifyRefreshToken(refreshToken);

    await prismaService.connection.refreshToken.update({
      data: { revokedAt: new Date() },
      where: { id: payload.tokenId },
    });
  }

  public async forgotPassword(input: { email: string; tenantSlug: string }) {
    const user = await prismaService.connection.user.findFirst({
      where: {
        deletedAt: null,
        email: input.email,
        tenant: { slug: input.tenantSlug },
      },
    });

    if (!user) {
      return { resetToken: null };
    }

    const resetToken = createOpaqueToken();

    await prismaService.connection.passwordResetToken.create({
      data: {
        expiresAt: addDays(new Date(), 1),
        tenantId: user.tenantId,
        tokenHash: hashToken(resetToken),
        userId: user.id,
      },
    });

    return { resetToken };
  }

  public async resetPassword(input: { password: string; token: string }) {
    const tokenHash = hashToken(input.token);
    const resetToken = await prismaService.connection.passwordResetToken.findUnique({
      where: { tokenHash },
    });

    if (!resetToken || resetToken.usedAt || resetToken.expiresAt < new Date()) {
      throw new ApiError({
        code: "INVALID_RESET_TOKEN",
        message: "Password reset token is invalid.",
        statusCode: 400,
      });
    }

    await prismaService.connection.$transaction([
      prismaService.connection.user.update({
        data: { passwordHash: await hashPassword(input.password) },
        where: { id: resetToken.userId },
      }),
      prismaService.connection.passwordResetToken.update({
        data: { usedAt: new Date() },
        where: { id: resetToken.id },
      }),
    ]);
  }

  public async verifyEmail(token: string) {
    const tokenHash = hashToken(token);
    const verification = await prismaService.connection.emailVerificationToken.findUnique({
      where: { tokenHash },
    });

    if (!verification || verification.usedAt || verification.expiresAt < new Date()) {
      throw new ApiError({
        code: "INVALID_EMAIL_VERIFICATION_TOKEN",
        message: "Email verification token is invalid.",
        statusCode: 400,
      });
    }

    await prismaService.connection.$transaction([
      prismaService.connection.user.update({
        data: { emailVerified: true },
        where: { id: verification.userId },
      }),
      prismaService.connection.emailVerificationToken.update({
        data: { usedAt: new Date() },
        where: { id: verification.id },
      }),
    ]);
  }

  private async issueTokens(userId: string, tenantId: string) {
    const user = await prismaService.connection.user.findUniqueOrThrow({
      include: { roles: { include: { role: true } } },
      where: { id: userId },
    });
    const expiresAt = addDays(new Date(), env.JWT_REFRESH_EXPIRES_IN_DAYS);
    const refreshRecord = await prismaService.connection.refreshToken.create({
      data: {
        expiresAt,
        tenantId,
        tokenHash: hashToken(createOpaqueToken()),
        userId,
      },
    });
    const principal = {
      email: user.email,
      roles: user.roles.map((assignment) => assignment.role.key),
      tenantId,
      userId,
    };

    return {
      accessToken: signAccessToken(principal),
      refreshToken: signRefreshToken({ tenantId, tokenId: refreshRecord.id, userId }),
    };
  }

  private sanitizeUser<TUser extends { passwordHash: string }>(user: TUser) {
    const { passwordHash, ...safeUser } = user;
    void passwordHash;

    return safeUser;
  }
}
