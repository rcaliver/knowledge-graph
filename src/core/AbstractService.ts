export abstract class AbstractService<TModel, TCreate> {
  abstract getById(id: string, ...args: any[]): Promise<TModel | null>
  abstract getAll(): Promise<TModel[]>
  abstract create(input: TCreate): Promise<TModel>
}
