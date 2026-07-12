import { describe, expect, it, vi } from "vitest";

const transactionMock = vi.fn(async (handler: (client: { marker: string }) => Promise<string>) =>
  handler({ marker: "transaction-client" }),
);

vi.mock("#src/database/prisma.js", () => ({
  prismaService: {
    connection: {
      $transaction: transactionMock,
    },
  },
}));

describe("runInTransaction", () => {
  it("delegates work to Prisma transaction client", async () => {
    const { runInTransaction } = await import("#src/database/transaction.js");

    const result = await runInTransaction((client) =>
      Promise.resolve("marker" in client ? String(client.marker) : "missing"),
    );

    expect(result).toBe("transaction-client");
    expect(transactionMock).toHaveBeenCalledOnce();
  });
});
