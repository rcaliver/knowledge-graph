import type { ITopic } from './Topic.js'

export class TopicTreeNode {
  constructor(
    public readonly topic: ITopic,
    public readonly children: TopicTreeNode[]
  ) {}
}
