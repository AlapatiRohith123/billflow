export type PaginationInput<TOrderBy> = {
  orderBy?: TOrderBy;
  page: number;
  pageSize: number;
};

export type PaginatedResult<TEntity> = {
  data: TEntity[];
  meta: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
};

export type RepositoryDelegate<TEntity, TCreateInput, TUpdateInput, TWhereInput, TOrderBy> = {
  count(args?: { where?: TWhereInput }): Promise<number>;
  create(args: { data: TCreateInput }): Promise<TEntity>;
  delete(args: { where: { id: string } }): Promise<TEntity>;
  findFirst(args: { where: TWhereInput }): Promise<TEntity | null>;
  findMany(args?: {
    orderBy?: TOrderBy;
    skip?: number;
    take?: number;
    where?: TWhereInput;
  }): Promise<TEntity[]>;
  findUnique(args: { where: { id: string } }): Promise<TEntity | null>;
  update(args: { data: TUpdateInput; where: { id: string } }): Promise<TEntity>;
};
