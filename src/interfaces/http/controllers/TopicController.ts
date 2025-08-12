import type { Request, Response } from "express"
import { TopicService } from "../../../domain/topics/services/TopicService.js"
import { AppError, AppErrorCode } from "../../../domain/shared/AppError.js"
import { pathQuerySchema, topicVersionQuerySchema } from "../validation/topicSchemas.js"
import { CreateTopicInput, UpdateTopicInput } from "../../../domain/topics/entities/Topic.js"

export class TopicController {
  constructor(private readonly topicService: TopicService) {}

  getAll = async (req: Request, res: Response) => {
    const topics = await this.topicService.getAll()

    return res.status(200).json({ data: topics })
  }

  getById = async (req: Request, res: Response) => {
    const { id } = req.params
    const versionParsed = topicVersionQuerySchema.safeParse(req.query)

    if (!id) {
      throw new AppError(422, 'ID is invalid', AppErrorCode.BAD_REQUEST)
    }

    if (versionParsed.success && versionParsed.data.version !== undefined) {
      const topicAtVersion = await this.topicService.getById(id, versionParsed.data.version)

      if (!topicAtVersion) {
        throw new AppError(404, 'Topic version not found', AppErrorCode.NOT_FOUND)
      }

      return res.status(200).json({ data: topicAtVersion })
    }

    const topic = await this.topicService.getById(id)

    if (!topic) {
      throw new AppError(404, 'Topic not found', AppErrorCode.NOT_FOUND)
    }

    return res.status(200).json({ data: topic })
  }

  getChildren = async (req: Request, res: Response) => {
    const { id } = req.params

    if (!id) {
      throw new AppError(422, 'ID is invalid', AppErrorCode.BAD_REQUEST)
    }

    const children = await this.topicService.getChildren(id)

    return res.status(200).json({ data: children })
  }

  getTree = async (req: Request, res: Response) => {
    const { id } = req.params

    if (!id) {
      throw new AppError(422, 'ID is invalid', AppErrorCode.BAD_REQUEST)
    }

    const tree = await this.topicService.getTree(id)

    return res.status(200).json({ data: tree })
  }

  getShortestPath = async (req: Request, res: Response) => {
    const parsed = pathQuerySchema.safeParse(req.query)
    
    if (!parsed.success) {
      throw new AppError(422, 'Validation error', AppErrorCode.BAD_REQUEST, parsed.error.format())
    }

    const path = await this.topicService.shortestPath(parsed.data.from, parsed.data.to)

    if (path.length === 0) {
      throw new AppError(404, 'Path not found', AppErrorCode.NOT_FOUND)
    }

    return res.status(200).json({ data: path })
  }

  create = async (req: Request, res: Response) => {
    const { name, content, parentTopicId } = req.body

    const input: CreateTopicInput = {
      name,
      content,
      parentTopicId,
    }

    const topic = await this.topicService.create(input)

    return res.status(201).json({ data: topic })
  }

  update = async (req: Request, res: Response) => {
    const { id } = req.params

    if (!id) {
      throw new AppError(422, 'ID is invalid', AppErrorCode.BAD_REQUEST)
    }

    const topic = await this.topicService.getById(id)

    if (!topic) {
      throw new AppError(404, 'Topic not found', AppErrorCode.NOT_FOUND)
    }

    const { name, content, parentTopicId } = req.body

    const input: UpdateTopicInput = {
      id,
      name,
      content,
      parentTopicId: parentTopicId ?? topic.parentTopicId,
    }

    const updatedTopic = await this.topicService.update(input)

    return res.status(200).json({ data: updatedTopic })
  }

  delete = async (req: Request, res: Response) => {
    const { id } = req.params

    if (!id) throw new AppError(422, 'ID is invalid', AppErrorCode.BAD_REQUEST)

    await this.topicService.delete(id)

    return res.status(204).send()
  }

  getVersions = async (req: Request, res: Response) => {
    const { id } = req.params

    if (!id) {
      return res.status(422).json({ error: 'ID is invalid' })
    }

    const versions = await this.topicService.getTopicVersions(id)

    return res.status(200).json({ data: versions })
  }
}
