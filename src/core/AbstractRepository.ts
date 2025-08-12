export abstract class AbstractRepository<TModel, TCreate> {
  abstract findById(id: string, ...args: any[]): Promise<TModel | null>
  abstract findAll(): Promise<TModel[]>
  abstract create(input: TCreate): Promise<TModel>
}
