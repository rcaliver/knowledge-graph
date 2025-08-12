import { randomUUID } from 'node:crypto'
import { ITopic } from '../entities/Topic.js'
import { ITopicVersion } from '../entities/TopicVersion.js'

export class TopicVersionFactory {
  static createFromTopic(topic: ITopic): ITopicVersion {
    return {
      id: randomUUID(),
      topicId: topic.id,
      version: topic.version,
      name: topic.name,
      content: topic.content,
      parentTopicId: topic.parentTopicId,
      createdAt: topic.createdAt,
      updatedAt: topic.updatedAt,
    }
  }
}
