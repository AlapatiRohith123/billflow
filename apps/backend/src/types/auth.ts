import type { RoleKey } from "@prisma/client";

export type AuthenticatedPrincipal = {
  email: string;
  roles: RoleKey[];
  tenantId: string;
  userId: string;
};

/* eslint-disable @typescript-eslint/no-namespace */
declare global {
  namespace Express {
    interface Request {
      principal?: AuthenticatedPrincipal;
      tenantId?: string;
    }
  }
}
