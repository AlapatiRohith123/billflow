import type {
  PaginatedResult,
  PaginationInput,
  RepositoryDelegate,
} from "#src/repositories/types/repository.types.js";

type EntityWithId = {
  id: string;
};

export abstract class BaseRepository<
  TEntity extends EntityWithId,
  TCreateInput extends object,
  TUpdateInput extends object,
  TWhereInput extends object,
  TOrderBy extends object,
> {
  protected constructor(
    protected readonly delegate: RepositoryDelegate<
      TEntity,
      TCreateInput,
      TUpdateInput,
      TWhereInput,
      TOrderBy
    >,
    private readonly softDelete = true,
  ) {}

  public findById(id: string) {
    return this.delegate.findUnique({ where: { id } });
  }

  public findMany(where?: TWhereInput, orderBy?: TOrderBy) {
    return this.delegate.findMany({ orderBy, where });
  }

  public create(data: TCreateInput) {
    return this.delegate.create({ data });
  }

  public update(id: string, data: TUpdateInput) {
    return this.delegate.update({ data, where: { id } });
  }

  public delete(id: string) {
    if (!this.softDelete) {
      return this.delegate.delete({ where: { id } });
    }

    return this.delegate.update({
      data: { deletedAt: new Date() } as unknown as TUpdateInput,
      where: { id },
    });
  }

  public async paginate(
    where: TWhereInput,
    pagination: PaginationInput<TOrderBy>,
  ): Promise<PaginatedResult<TEntity>> {
    const page = Math.max(1, pagination.page);
    const pageSize = Math.min(Math.max(1, pagination.pageSize), 100);
    const skip = (page - 1) * pageSize;
    const [data, total] = await Promise.all([
      this.delegate.findMany({
        orderBy: pagination.orderBy,
        skip,
        take: pageSize,
        where,
      }),
      this.delegate.count({ where }),
    ]);

    return {
      data,
      meta: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  }

  public async exists(where: TWhereInput) {
    const record = await this.delegate.findFirst({ where });

    return record !== null;
  }

  public count(where?: TWhereInput) {
    return this.delegate.count({ where });
  }
}
