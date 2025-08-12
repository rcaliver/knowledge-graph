import type { CreateResourceInput, IResource, UpdateResourceInput } from '../entities/Resource.js'

export interface IResourceRepository {
  findAll(): Promise<IResource[]>
  findById(id: string): Promise<IResource | null>
  findByTopic(topicId: string): Promise<IResource[]>
  create(input: CreateResourceInput): Promise<IResource>
  update(input: UpdateResourceInput): Promise<IResource>
  delete(id: string): Promise<void>
}
