import { Prisma } from "@prisma/client";

import { prismaService } from "#src/database/prisma.js";
import { AuditService } from "#src/services/audit.service.js";
import { ApiError } from "#src/utils/api-error.js";
import { createOpaqueToken, hashPassword, hashToken } from "#src/utils/crypto.js";

const toDecimal = (value: string | number) => new Prisma.Decimal(value);

export class PlatformService {
  public constructor(private readonly auditService = new AuditService()) {}

  public getOrganization(tenantId: string) {
    return prismaService.connection.tenant.findUniqueOrThrow({
      include: { organizationSettings: true },
      where: { id: tenantId },
    });
  }

  public async updateOrganization(
    tenantId: string,
    actorId: string,
    data: Record<string, unknown>,
  ) {
    const previous = await this.getOrganization(tenantId);
    const updated = await prismaService.connection.tenant.update({
      data,
      where: { id: tenantId },
    });

    await this.auditService.record({
      action: "organization.update",
      actorId,
      entity: "Tenant",
      entityId: tenantId,
      newValue: updated,
      previousValue: previous,
      tenantId,
    });

    return updated;
  }

  public listUsers(tenantId: string) {
    return prismaService.connection.user.findMany({
      include: { roles: { include: { role: true } } },
      orderBy: { createdAt: "desc" },
      where: { deletedAt: null, tenantId },
    });
  }

  public async inviteUser(
    tenantId: string,
    actorId: string,
    input: {
      email: string;
      firstName: string;
      lastName: string;
      role: "ADMIN" | "BILLING_MANAGER" | "MEMBER" | "VIEWER";
    },
  ) {
    const role = await prismaService.connection.role.findUniqueOrThrow({
      where: { key: input.role },
    });
    const temporaryPassword = createOpaqueToken();
    const inviteToken = createOpaqueToken();
    const user = await prismaService.connection.user.create({
      data: {
        email: input.email,
        firstName: input.firstName,
        lastName: input.lastName,
        passwordHash: await hashPassword(temporaryPassword),
        roles: { create: { roleId: role.id, tenantId } },
        status: "INVITED",
        tenantId,
      },
    });

    await prismaService.connection.invitation.create({
      data: {
        email: input.email,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        invitedById: actorId,
        roleId: role.id,
        tenantId,
        tokenHash: hashToken(inviteToken),
      },
    });
    await this.auditService.record({
      action: "user.invite",
      actorId,
      entity: "User",
      entityId: user.id,
      tenantId,
    });

    return { inviteToken, temporaryPassword, user };
  }

  public async updateUser(
    tenantId: string,
    actorId: string,
    userId: string,
    input: Record<string, unknown>,
  ) {
    const { role, ...userData } = input;
    const updated = await prismaService.connection.$transaction(async (transaction) => {
      const user = await transaction.user.update({
        data: userData,
        where: { id: userId, tenantId },
      });

      if (role) {
        const nextRole = await transaction.role.findUniqueOrThrow({
          where: { key: role as never },
        });
        await transaction.userRole.deleteMany({ where: { tenantId, userId } });
        await transaction.userRole.create({ data: { roleId: nextRole.id, tenantId, userId } });
      }

      return user;
    });

    await this.auditService.record({
      action: "user.update",
      actorId,
      entity: "User",
      entityId: userId,
      tenantId,
    });

    return updated;
  }

  public async removeUser(tenantId: string, actorId: string, userId: string) {
    const user = await prismaService.connection.user.update({
      data: { deletedAt: new Date(), status: "DEACTIVATED" },
      where: { id: userId, tenantId },
    });

    await this.auditService.record({
      action: "user.remove",
      actorId,
      entity: "User",
      entityId: userId,
      tenantId,
    });

    return user;
  }

  public listPlans() {
    return prismaService.connection.plan.findMany({
      orderBy: { monthlyPrice: "asc" },
      where: { deletedAt: null, status: "ACTIVE" },
    });
  }

  public getActiveSubscription(tenantId: string) {
    return prismaService.connection.tenantSubscription.findFirst({
      include: { plan: true },
      where: { deletedAt: null, status: { in: ["ACTIVE", "TRIALING"] }, tenantId },
    });
  }

  public async subscribe(
    tenantId: string,
    actorId: string,
    input: { billingCycle: "MONTHLY" | "YEARLY"; planId: string },
  ) {
    const existing = await this.getActiveSubscription(tenantId);

    if (existing) {
      throw new ApiError({
        code: "ACTIVE_SUBSCRIPTION_EXISTS",
        message: "Tenant already has an active subscription.",
        statusCode: 409,
      });
    }

    const subscription = await prismaService.connection.tenantSubscription.create({
      data: {
        billingCycle: input.billingCycle,
        planId: input.planId,
        renewalDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        status: "TRIALING",
        tenantId,
        trialEnd: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      },
      include: { plan: true },
    });

    await this.auditService.record({
      action: "subscription.subscribe",
      actorId,
      entity: "TenantSubscription",
      entityId: subscription.id,
      tenantId,
    });

    return subscription;
  }

  public async changeSubscription(
    tenantId: string,
    actorId: string,
    subscriptionId: string,
    input: { billingCycle?: "MONTHLY" | "YEARLY"; planId?: string },
  ) {
    const subscription = await prismaService.connection.tenantSubscription.update({
      data: input,
      include: { plan: true },
      where: { id: subscriptionId, tenantId },
    });

    await this.auditService.record({
      action: "subscription.change",
      actorId,
      entity: "TenantSubscription",
      entityId: subscriptionId,
      tenantId,
    });

    return subscription;
  }

  public cancelSubscription(tenantId: string, subscriptionId: string) {
    return prismaService.connection.tenantSubscription.update({
      data: { cancelledAt: new Date(), status: "CANCELLED" },
      where: { id: subscriptionId, tenantId },
    });
  }

  public renewSubscription(tenantId: string, subscriptionId: string) {
    return prismaService.connection.tenantSubscription.update({
      data: {
        renewalDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        status: "ACTIVE",
      },
      where: { id: subscriptionId, tenantId },
    });
  }

  public listInvoices(tenantId: string) {
    return prismaService.connection.invoice.findMany({
      include: { items: true, payments: true },
      orderBy: { createdAt: "desc" },
      where: { deletedAt: null, tenantId },
    });
  }

  public getInvoice(tenantId: string, invoiceId: string) {
    return prismaService.connection.invoice.findUniqueOrThrow({
      include: { items: true, payments: true },
      where: { id: invoiceId, tenantId },
    });
  }

  public async generateInvoice(
    tenantId: string,
    input: {
      dueDate: Date;
      items: Array<{
        description: string;
        quantity: number;
        tax: string | number;
        unitPrice: string | number;
      }>;
      subscriptionId?: string;
    },
  ) {
    const tenant = await prismaService.connection.tenant.findUniqueOrThrow({
      where: { id: tenantId },
    });
    const totals = input.items.map((item) => {
      const unitPrice = toDecimal(item.unitPrice);
      const tax = toDecimal(item.tax);
      const subtotal = unitPrice.mul(item.quantity);

      return { ...item, subtotal, tax, total: subtotal.add(tax), unitPrice };
    });
    const subtotal = totals.reduce((sum, item) => sum.add(item.subtotal), new Prisma.Decimal(0));
    const tax = totals.reduce((sum, item) => sum.add(item.tax), new Prisma.Decimal(0));
    const total = subtotal.add(tax);
    const invoiceNumber = `INV-${Date.now()}`;

    return prismaService.connection.invoice.create({
      data: {
        currency: tenant.currency,
        dueDate: input.dueDate,
        invoiceNumber,
        items: {
          create: totals.map((item) => ({
            description: item.description,
            quantity: item.quantity,
            tax: item.tax,
            tenantId,
            total: item.total,
            unitPrice: item.unitPrice,
          })),
        },
        status: "OPEN",
        subscriptionId: input.subscriptionId,
        subtotal,
        tax,
        tenantId,
        total,
      },
      include: { items: true },
    });
  }

  public async recordPayment(
    tenantId: string,
    input: {
      amount: string | number;
      gateway: "STRIPE" | "PAYPAL" | "RAZORPAY" | "MANUAL";
      gatewayTransactionId?: string;
      invoiceId: string;
    },
  ) {
    const invoice = await prismaService.connection.invoice.findUniqueOrThrow({
      where: { id: input.invoiceId, tenantId },
    });
    const payment = await prismaService.connection.payment.create({
      data: {
        amount: toDecimal(input.amount),
        currency: invoice.currency,
        gateway: input.gateway,
        gatewayTransactionId: input.gatewayTransactionId ?? `manual-${Date.now()}`,
        invoiceId: invoice.id,
        paidAt: new Date(),
        status: "SUCCEEDED",
        tenantId,
      },
    });

    await prismaService.connection.invoice.update({
      data: { paidAt: new Date(), status: "PAID" },
      where: { id: invoice.id },
    });

    return payment;
  }

  public listPayments(tenantId: string) {
    return prismaService.connection.payment.findMany({
      include: { invoice: true },
      orderBy: { createdAt: "desc" },
      where: { deletedAt: null, tenantId },
    });
  }

  public listNotifications(tenantId: string, userId: string) {
    return prismaService.connection.notification.findMany({
      orderBy: { createdAt: "desc" },
      where: { deletedAt: null, tenantId, OR: [{ userId }, { userId: null }] },
    });
  }

  public markNotificationRead(tenantId: string, notificationId: string) {
    return prismaService.connection.notification.update({
      data: { readAt: new Date() },
      where: { id: notificationId, tenantId },
    });
  }

  public listAuditLogs(tenantId: string) {
    return prismaService.connection.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
      where: { tenantId },
    });
  }

  public async dashboard(tenantId: string) {
    const [subscription, invoiceCount, paymentCount, recentInvoices, recentPayments, payments] =
      await Promise.all([
        this.getActiveSubscription(tenantId),
        prismaService.connection.invoice.count({ where: { deletedAt: null, tenantId } }),
        prismaService.connection.payment.count({ where: { deletedAt: null, tenantId } }),
        prismaService.connection.invoice.findMany({
          orderBy: { createdAt: "desc" },
          take: 5,
          where: { deletedAt: null, tenantId },
        }),
        prismaService.connection.payment.findMany({
          orderBy: { createdAt: "desc" },
          take: 5,
          where: { deletedAt: null, tenantId },
        }),
        prismaService.connection.payment.findMany({
          where: { deletedAt: null, status: "SUCCEEDED", tenantId },
        }),
      ]);
    const monthlySpending = payments.reduce(
      (sum, payment) => sum.add(payment.amount),
      new Prisma.Decimal(0),
    );

    return {
      activeSubscription: subscription,
      invoiceCount,
      monthlySpending: monthlySpending.toNumber(),
      paymentCount,
      recentInvoices,
      recentPayments,
    };
  }
}
