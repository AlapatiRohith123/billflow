import jwt, { type SignOptions } from "jsonwebtoken";

import { env } from "#src/config/environment.js";
import type { AuthenticatedPrincipal } from "#src/types/auth.js";

export type AccessTokenPayload = AuthenticatedPrincipal & {
  type: "access";
};

export type RefreshTokenPayload = {
  tenantId: string;
  tokenId: string;
  type: "refresh";
  userId: string;
};

export function signAccessToken(principal: AuthenticatedPrincipal) {
  return jwt.sign(
    {
      ...principal,
      type: "access",
    } satisfies AccessTokenPayload,
    env.JWT_ACCESS_SECRET,
    { expiresIn: env.JWT_ACCESS_EXPIRES_IN } as SignOptions,
  );
}

export function signRefreshToken(payload: Omit<RefreshTokenPayload, "type">) {
  return jwt.sign(
    {
      ...payload,
      type: "refresh",
    } satisfies RefreshTokenPayload,
    env.JWT_REFRESH_SECRET,
    { expiresIn: `${env.JWT_REFRESH_EXPIRES_IN_DAYS}d` } as SignOptions,
  );
}

export function verifyAccessToken(token: string) {
  return jwt.verify(token, env.JWT_ACCESS_SECRET) as AccessTokenPayload;
}

export function verifyRefreshToken(token: string) {
  return jwt.verify(token, env.JWT_REFRESH_SECRET) as RefreshTokenPayload;
}
