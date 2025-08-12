import { CreateResourceInput, IResource, UpdateResourceInput } from '../entities/Resource.js'
import { IResourceRepository } from '../repositories/IResourceRepository.js'
import { AbstractService } from '../../../core/AbstractService.js'

export class ResourceService extends AbstractService<IResource, CreateResourceInput> {
  constructor(private readonly resourceRepository: IResourceRepository) {
    super()
  }

  getAll(): Promise<IResource[]> {
    return this.resourceRepository.findAll()
  }

  create(input: CreateResourceInput): Promise<IResource> {
    return this.resourceRepository.create(input)
  }

  getById(id: string): Promise<IResource | null> {
    return this.resourceRepository.findById(id)
  }

  getByTopic(topicId: string): Promise<IResource[]> {
    return this.resourceRepository.findByTopic(topicId)
  }

  update(input: UpdateResourceInput): Promise<IResource> {
    return this.resourceRepository.update(input)
  }

  delete(id: string): Promise<void> {
    return this.resourceRepository.delete(id)
  }
}
