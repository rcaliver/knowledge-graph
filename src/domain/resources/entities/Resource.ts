import { randomUUID } from 'node:crypto'

export type ResourceType = 'video' | 'article' | 'pdf'

export interface IResource {
  id: string
  topicId: string
  url: string
  description: string
  type: ResourceType
  createdAt: Date
  updatedAt: Date
}

export interface CreateResourceInput {
  topicId: string
  url: string
  description: string
  type: ResourceType
}

export interface UpdateResourceInput {
  id: string
  url?: string
  description?: string
  type?: ResourceType
}

export class Resource implements IResource {
  public readonly id: string
  public readonly topicId: string
  public url: string
  public description: string
  public type: ResourceType
  public readonly createdAt: Date
  public updatedAt: Date

  private constructor(props: IResource) {
    this.id = props.id
    this.topicId = props.topicId
    this.url = props.url
    this.description = props.description
    this.type = props.type
    this.createdAt = props.createdAt
    this.updatedAt = props.updatedAt
  }

  public static create(input: CreateResourceInput): Resource {
    const now = new Date()
    const resource: IResource = {
      id: randomUUID(),
      topicId: input.topicId,
      url: input.url,
      description: input.description,
      type: input.type,
      createdAt: now,
      updatedAt: now,
    }

    return new Resource(resource)
  }
}
