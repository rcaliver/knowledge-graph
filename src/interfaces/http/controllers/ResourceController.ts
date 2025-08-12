import type { Request, Response } from 'express'
import { ResourceService } from '../../../domain/resources/services/ResourceService.js'
import { CreateResourceInput, UpdateResourceInput } from '../../../domain/resources/entities/Resource.js'
import { AppError, AppErrorCode } from '../../../domain/shared/AppError.js'

export class ResourceController {
  constructor(private readonly resourceService: ResourceService) {}

  create = async (req: Request, res: Response) => {
    const input = req.body as CreateResourceInput
    const resource = await this.resourceService.create(input)

    return res.status(201).json({ data: resource })
  }

  getById = async (req: Request, res: Response) => {
    const { id = '' } = req.params
    const resource = await this.resourceService.getById(id)

    if (!resource) {
      throw new AppError(404, 'Resource not found', AppErrorCode.NOT_FOUND)
    }

    return res.status(200).json({ data: resource })
  }

  getByTopic = async (req: Request, res: Response) => {
    const { topicId = '' } = req.params
    const resources = await this.resourceService.getByTopic(topicId)

    return res.status(200).json({ data: resources })
  }

  update = async (req: Request, res: Response) => {
    const { id = '' } = req.params
    const input: UpdateResourceInput = { id, ...req.body }
    const resource = await this.resourceService.update(input)

    return res.status(200).json({ data: resource })
  }

  delete = async (req: Request, res: Response) => {
    const { id = '' } = req.params
    await this.resourceService.delete(id)

    return res.status(204).send()
  }
}


