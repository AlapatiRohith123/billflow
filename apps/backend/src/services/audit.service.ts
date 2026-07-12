import { prismaService } from "#src/database/prisma.js";

const toJsonValue = (value: unknown) =>
  value === undefined ? undefined : (JSON.parse(JSON.stringify(value)) as object);

type AuditLogInput = {
  action: string;
  actorId?: string;
  entity: string;
  entityId: string;
  ipAddress?: string;
  newValue?: unknown;
  previousValue?: unknown;
  tenantId: string;
  userAgent?: string;
};

export class AuditService {
  public async record(input: AuditLogInput) {
    await prismaService.connection.auditLog.create({
      data: {
        action: input.action,
        actorId: input.actorId,
        entity: input.entity,
        entityId: input.entityId,
        ipAddress: input.ipAddress,
        newValue: toJsonValue(input.newValue),
        previousValue: toJsonValue(input.previousValue),
        tenantId: input.tenantId,
        userAgent: input.userAgent,
      },
    });
  }
}
