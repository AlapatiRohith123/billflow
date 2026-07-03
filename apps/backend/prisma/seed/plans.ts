import { PlanStatus, Prisma, type PrismaClient } from "@prisma/client";

const plans = [
  {
    description: "Core billing tools for early-stage SaaS teams.",
    features: {
      analytics: "basic",
      support: "email",
    },
    maxInvoices: 500,
    maxStorage: 1024,
    maxUsers: 5,
    monthlyPrice: new Prisma.Decimal("29.00"),
    name: "Starter",
    status: PlanStatus.ACTIVE,
    yearlyPrice: new Prisma.Decimal("290.00"),
  },
  {
    description: "Advanced subscription and invoicing operations for growing companies.",
    features: {
      analytics: "advanced",
      support: "priority",
    },
    maxInvoices: 5000,
    maxStorage: 10240,
    maxUsers: 25,
    monthlyPrice: new Prisma.Decimal("99.00"),
    name: "Professional",
    status: PlanStatus.ACTIVE,
    yearlyPrice: new Prisma.Decimal("990.00"),
  },
  {
    description: "Enterprise billing foundation with higher limits and dedicated support.",
    features: {
      analytics: "enterprise",
      support: "dedicated",
    },
    maxInvoices: 100000,
    maxStorage: 102400,
    maxUsers: 250,
    monthlyPrice: new Prisma.Decimal("499.00"),
    name: "Enterprise",
    status: PlanStatus.ACTIVE,
    yearlyPrice: new Prisma.Decimal("4990.00"),
  },
] as const;

export async function seedPlans(prisma: PrismaClient) {
  await Promise.all(
    plans.map((plan) =>
      prisma.plan.upsert({
        create: plan,
        update: plan,
        where: {
          name: plan.name,
        },
      }),
    ),
  );
}
