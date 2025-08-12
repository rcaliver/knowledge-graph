import db from '../../../db.js'
import type { IResourceRepository } from '../../../domain/resources/repositories/IResourceRepository.js'
import type { CreateResourceInput, IResource, UpdateResourceInput } from '../../../domain/resources/entities/Resource.js'
import { Resource } from '../../../domain/resources/entities/Resource.js'
import { AbstractRepository } from '../../../core/AbstractRepository.js'

export class ResourceRepository extends AbstractRepository<IResource, CreateResourceInput> implements IResourceRepository {
  async findAll(): Promise<IResource[]> {
    return db.data.resources
  }

  async findById(id: string): Promise<IResource | null> {
    return db.data.resources?.find((resource: IResource) => resource.id === id) ?? null
  }

  async findByTopic(topicId: string): Promise<IResource[]> {
    return (db.data.resources ?? []).filter((resource: IResource) => resource.topicId === topicId)
  }

  async create(input: CreateResourceInput): Promise<IResource> {
    const resource = Resource.create(input)
    if (!db.data.resources) db.data.resources = []
    db.data.resources.push(resource)
    await db.write()

    return resource
  }

  async update(input: UpdateResourceInput): Promise<IResource> {
    const resources: IResource[] = db.data.resources ?? []
    const idx = resources.findIndex((resource: IResource) => resource.id === input.id)
    if (idx === -1) throw new Error('Resource not found')
    const existing = resources[idx] as IResource

    resources[idx] = { ...existing }
    if (input.url !== undefined) resources[idx].url = input.url
    if (input.description !== undefined) resources[idx].description = input.description
    if (input.type !== undefined) resources[idx].type = input.type
    resources[idx].updatedAt = new Date()
    await db.write()

    return resources[idx]
  }

  async delete(id: string): Promise<void> {
    db.data.resources = (db.data.resources ?? []).filter((r: IResource) => r.id !== id)
    await db.write()
  }
}
