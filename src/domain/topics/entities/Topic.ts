import { randomUUID } from 'node:crypto'

export interface ITopic {
  id: string
  version: number
  parentTopicId: string | null
  name: string
  content: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateTopicInput {
  id?: string
  version?: number
  name: string
  content: string
  parentTopicId: string | null
  createdAt?: Date
  updatedAt?: Date
}

export interface UpdateTopicInput extends CreateTopicInput {
  id: string
}

export class Topic implements ITopic {
  public readonly id: string
  public version: number
  public parentTopicId: string | null
  public name: string
  public content: string
  public readonly createdAt: Date
  public updatedAt: Date

  private constructor(props: ITopic) {
    this.id = props.id
    this.version = props.version
    this.parentTopicId = props.parentTopicId
    this.name = props.name
    this.content = props.content
    this.createdAt = props.createdAt
    this.updatedAt = props.updatedAt
  }

  public static create(input: CreateTopicInput): Topic {
    const { version, parentTopicId, name, content } = input
    const now = new Date()

    return new Topic({
      id: input.id ?? randomUUID(),
      version: version ?? 1,
      parentTopicId: parentTopicId ?? null,
      name,
      content,
      createdAt: now,
      updatedAt: now,
    })
  }
}
