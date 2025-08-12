import { CreateTopicInput, ITopic, UpdateTopicInput } from "../entities/Topic.js";
import { ITopicVersion } from "../entities/TopicVersion.js";
import { TopicTreeNode } from "../entities/TopicTreeNode.js";
import { AppError, AppErrorCode } from "../../shared/AppError.js";
import { ITopicRepository } from "../repositories/ITopicRepository.js";

export class TopicService {
  constructor(private readonly topicRepository: ITopicRepository) {}

  async getAll(): Promise<ITopic[]> {
    return this.topicRepository.findAll();
  }

  async getById(id: string, versionNumber?: number): Promise<ITopic | null> {
    return this.topicRepository.findById(id, versionNumber)
  }

  async getChildren(id: string): Promise<ITopic[]> {
    return this.topicRepository.findChildren(id)
  }

  async getTree(id: string): Promise<TopicTreeNode> {
    const root = await this.topicRepository.findById(id)

    if (!root) {
      return Promise.reject(new Error('Topic not found'))
    } 

    const build = async (node: ITopic): Promise<TopicTreeNode> => {
      const children = await this.topicRepository.findChildren(node.id)
      const childrenTwo = await Promise.all(children.map(build))

      return new TopicTreeNode(node, childrenTwo)
    }

    return build(root)
  }

  async getTreeComposite(id: string): Promise<{ toJSON: () => { topic: ITopic, children: unknown[] } }> {
    const build = async (topicId: string): Promise<{ topic: ITopic; children: unknown[] }> => {
      const node = await this.topicRepository.findById(topicId)
      
      if (!node) {
        return Promise.reject(new Error('Topic not found'))
      }

      const children = await this.topicRepository.findChildren(topicId)
      const childrenTwo: unknown[] = []
      for (const child of children) {
        childrenTwo.push(await build(child.id))
      }

      return { topic: node, children: childrenTwo }
    }

    const root = await build(id)

    return { toJSON: () => root }
  }

  async shortestPath(fromId: string, toId: string): Promise<string[]> {
    if (fromId === toId) return [fromId]

    const topics = await this.topicRepository.findAll()
    const idToTopic = new Map<string, ITopic>()

    for (const topic of topics) {
      idToTopic.set(topic.id, topic)
    }

    if (!idToTopic.has(fromId) || !idToTopic.has(toId)) return []

    const childrenByParent = new Map<string, string[]>()
    for (const topic of topics) {
      if (topic.parentTopicId) {
        const arr = childrenByParent.get(topic.parentTopicId) ?? []
        arr.push(topic.id)
        childrenByParent.set(topic.parentTopicId, arr)
      }
    }

    const neighborsOf = (id: string): string[] => {
      const topic = idToTopic.get(id)

      if (!topic) {
        return []
      }

      const neighbors: string[] = []

      if (topic.parentTopicId) {
        neighbors.push(topic.parentTopicId)
      }

      const children = childrenByParent.get(id)

      if (children) {
        neighbors.push(...children)
      }

      return neighbors
    }

    const visited = new Set<string>()
    const queue: string[] = []
    const previous = new Map<string, string | null>()

    const enqueue = (id: string, prev: string | null) => {
      if (visited.has(id)) {
        return
      }

      visited.add(id)
      previous.set(id, prev)
      queue.push(id)
    }

    enqueue(fromId, null)

    while (queue.length > 0) {
      const current = queue.shift() as string
      if (current === toId) {
        break
      }

      const neighbors = neighborsOf(current)
      for (const n of neighbors) {
        if (!visited.has(n)) {
          enqueue(n, current)
        }
      }
    }

    if (!previous.has(toId)) {
      return []
    }

    const path: string[] = []
    let cursor: string | null = toId

    while (cursor) {
      path.push(cursor)
      cursor = previous.get(cursor) ?? null
    }

    return path.reverse()
  }

  async create(input: CreateTopicInput): Promise<ITopic> {
    if (input.parentTopicId) {
      const parent = await this.topicRepository.findById(input.parentTopicId)

      if (!parent) {
        throw new AppError(404, 'Parent topic not found', AppErrorCode.NOT_FOUND)
      }
    }

    return this.topicRepository.create(input)
  }

  async update(input: UpdateTopicInput): Promise<ITopic> {
    const current = await this.topicRepository.findById(input.id)

    if (!current) {
      throw new AppError(404, 'Topic not found', AppErrorCode.NOT_FOUND)
    }

    if (input.parentTopicId) {
      const parent = await this.topicRepository.findById(input.parentTopicId)

      if (!parent) {
        throw new AppError(404, 'Parent topic not found', AppErrorCode.NOT_FOUND)
      }
    }

    return this.topicRepository.update(input)
  }

  async delete(id: string): Promise<void> {
    return this.topicRepository.delete(id)
  }

  async getTopicVersions(id: string): Promise<ITopicVersion[]> {
    return this.topicRepository.getTopicVersions(id)
  }
}
