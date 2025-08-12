export interface ITopicVersion {
  id: string
  topicId: string
  version: number
  name: string
  content: string
  parentTopicId: string | null
  createdAt: Date
  updatedAt: Date
}

export class TopicVersion implements ITopicVersion {
  public readonly id: string
  public readonly topicId: string
  public readonly version: number
  public readonly name: string
  public readonly content: string
  public readonly parentTopicId: string | null
  public readonly createdAt: Date
  public readonly updatedAt: Date

  private constructor(props: ITopicVersion) {
    this.id = props.id
    this.topicId = props.topicId
    this.version = props.version
    this.name = props.name
    this.content = props.content
    this.parentTopicId = props.parentTopicId
    this.createdAt = props.createdAt
    this.updatedAt = props.updatedAt
  }

  public static create(props: ITopicVersion): TopicVersion {
    return new TopicVersion(props)
  }
}
