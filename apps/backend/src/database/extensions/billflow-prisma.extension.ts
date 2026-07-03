import { Prisma } from "@prisma/client";

type FindFirstCapableDelegate = {
  findFirst(args: { select: { id: true }; where: unknown }): Promise<unknown>;
};

export const billflowPrismaExtension = Prisma.defineExtension({
  name: "billflow-prisma-extension",
  model: {
    $allModels: {
      async exists<TModel>(
        this: TModel,
        where: Prisma.Args<TModel, "findFirst">["where"],
      ): Promise<boolean> {
        const delegate = Prisma.getExtensionContext(this) as unknown as FindFirstCapableDelegate;
        const record = await delegate.findFirst({
          select: { id: true },
          where,
        });

        return record !== null;
      },
    },
  },
});
