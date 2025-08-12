import db from "../../../db.js";
import type { CreateTopicInput, ITopic, UpdateTopicInput } from "../../../domain/topics/entities/Topic.js";
import { Topic } from "../../../domain/topics/entities/Topic.js";
import { ITopicVersion } from "../../../domain/topics/entities/TopicVersion.js";
import { TopicVersionFactory } from "../../../domain/topics/factories/TopicVersionFactory.js";
import { AbstractRepository } from "../../../core/AbstractRepository.js";
import { ITopicRepository } from "../../../domain/topics/repositories/ITopicRepository.js";

export class TopicRepository extends AbstractRepository<ITopic, CreateTopicInput> implements ITopicRepository {
  async findAll(): Promise<ITopic[]> {
    return db.data.topics;
  }

  async findById(id: string, versionNumber?: number): Promise<ITopic | null> {
    if (versionNumber !== undefined) {
      return this.findByIdAndVersion(id, versionNumber)
    }

    return db.data.topics.find((topic: ITopic) => topic.id === id) || null;
  }

  async findByIdAndVersion(id: string, versionNumber: number): Promise<ITopic | null> {
    const version = db.data.topicVersions.find((version: ITopicVersion) => version.topicId === id && Number(version.version) === Number(versionNumber))

    if (!version) return null

    return Topic.create({
      id: version.topicId,
      version: version.version,
      name: version.name,
      content: version.content,
      parentTopicId: version.parentTopicId,
      createdAt: version.createdAt,
      updatedAt: version.updatedAt,
    })
  }

  async findChildren(parentId: string): Promise<ITopic[]> {
    return db.data.topics.filter((topic: ITopic) => topic.parentTopicId === parentId)
  }

  async create(input: CreateTopicInput): Promise<ITopic> {
    const topic = Topic.create(input)
    db.data.topics.push(topic)

    db.data.topicVersions.push(TopicVersionFactory.createFromTopic(topic))

    await db.write()

    return topic
  }

  async update(input: UpdateTopicInput): Promise<ITopic> {
    const topic = db.data.topics.find((topic: ITopic) => topic.id === input.id)

    if (!topic) {
      throw new Error('Topic not found')
    }

    topic.version = topic.version + 1
    topic.name = input.name
    topic.content = input.content
    topic.parentTopicId = input.parentTopicId
    topic.updatedAt = new Date()

    db.data.topicVersions.push(TopicVersionFactory.createFromTopic(topic))

    await db.write()

    return topic
  }

  async delete(id: string): Promise<void> {
    db.data.topics = db.data.topics.filter((topic: ITopic) => topic.id !== id)
    await db.write()
  }

  async getTopicVersions(id: string): Promise<ITopicVersion[]> {
    return db.data.topicVersions.filter((topicVersion: ITopicVersion) => topicVersion.topicId === id)
  }
}
