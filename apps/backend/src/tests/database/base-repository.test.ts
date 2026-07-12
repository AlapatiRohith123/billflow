import { describe, expect, it } from "vitest";

import { BaseRepository } from "#src/repositories/base.repository.js";
import type { RepositoryDelegate } from "#src/repositories/types/repository.types.js";

type TestEntity = {
  deletedAt: Date | null;
  id: string;
  name: string;
};

type TestCreateInput = {
  name: string;
};

type TestUpdateInput = Partial<TestEntity>;

type TestWhereInput = Partial<TestEntity>;

type TestOrderBy = {
  name?: "asc" | "desc";
};

class InMemoryDelegate implements RepositoryDelegate<
  TestEntity,
  TestCreateInput,
  TestUpdateInput,
  TestWhereInput,
  TestOrderBy
> {
  private records = new Map<string, TestEntity>();

  public count(args?: { where?: TestWhereInput }) {
    return Promise.resolve(this.filter(args?.where).length);
  }

  public create(args: { data: TestCreateInput }) {
    const record = {
      deletedAt: null,
      id: crypto.randomUUID(),
      name: args.data.name,
    };

    this.records.set(record.id, record);

    return Promise.resolve(record);
  }

  public async delete(args: { where: { id: string } }) {
    const record = await this.findUnique(args);

    if (!record) {
      throw new Error("Record not found");
    }

    this.records.delete(args.where.id);

    return record;
  }

  public findFirst(args: { where: TestWhereInput }) {
    return Promise.resolve(this.filter(args.where)[0] ?? null);
  }

  public findMany(args?: {
    orderBy?: TestOrderBy;
    skip?: number;
    take?: number;
    where?: TestWhereInput;
  }) {
    const data = this.filter(args?.where);
    const ordered = args?.orderBy?.name
      ? data.sort((left, right) =>
          args.orderBy?.name === "asc"
            ? left.name.localeCompare(right.name)
            : right.name.localeCompare(left.name),
        )
      : data;

    return Promise.resolve(
      ordered.slice(args?.skip ?? 0, (args?.skip ?? 0) + (args?.take ?? ordered.length)),
    );
  }

  public findUnique(args: { where: { id: string } }) {
    return Promise.resolve(this.records.get(args.where.id) ?? null);
  }

  public async update(args: { data: TestUpdateInput; where: { id: string } }) {
    const existing = await this.findUnique(args);

    if (!existing) {
      throw new Error("Record not found");
    }

    const updated = { ...existing, ...args.data };
    this.records.set(args.where.id, updated);

    return updated;
  }

  private filter(where?: TestWhereInput) {
    const records = Array.from(this.records.values());

    if (!where) {
      return records;
    }

    return records.filter((record) =>
      Object.entries(where).every(([key, value]) => record[key as keyof TestEntity] === value),
    );
  }
}

class TestRepository extends BaseRepository<
  TestEntity,
  TestCreateInput,
  TestUpdateInput,
  TestWhereInput,
  TestOrderBy
> {
  public constructor(delegate = new InMemoryDelegate()) {
    super(delegate);
  }
}

describe("BaseRepository", () => {
  it("supports create, findById, update, exists, count, paginate, and soft delete", async () => {
    const repository = new TestRepository();
    const first = await repository.create({ name: "Alpha" });
    await repository.create({ name: "Beta" });

    await expect(repository.findById(first.id)).resolves.toMatchObject({ name: "Alpha" });
    await expect(repository.exists({ name: "Beta" })).resolves.toBe(true);
    await expect(repository.count()).resolves.toBe(2);

    await repository.update(first.id, { name: "Alpha Updated" });

    const page = await repository.paginate({}, { orderBy: { name: "asc" }, page: 1, pageSize: 1 });

    expect(page.data).toHaveLength(1);
    expect(page.meta).toEqual({ page: 1, pageSize: 1, total: 2, totalPages: 2 });

    const deleted = await repository.delete(first.id);

    expect(deleted.deletedAt).toBeInstanceOf(Date);
  });
});
