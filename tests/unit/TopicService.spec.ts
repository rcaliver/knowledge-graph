jest.mock('../../src/db.js', () => {
  const defaultData = { topics: [], topicVersions: [], resources: [], users: [] }
  const db = { data: defaultData, write: async () => {} }
  return { __esModule: true, default: db }
})

const { TopicService } = require('../../src/domain/topics/services/TopicService.js') as typeof import('../../src/domain/topics/services/TopicService.js')
const { TopicRepository } = require('../../src/infrastructure/persistence/lowdb/TopicRepository.js') as typeof import('../../src/infrastructure/persistence/lowdb/TopicRepository.js')
const db = (require('../../src/db.js') as any).default

describe('TopicService', () => {
  const repo = new TopicRepository()
  const service = new TopicService(repo as any)

  beforeEach(async () => {
    db.data.topics = []
    db.data.topicVersions = []
    await db.write()
  })

  test('create topic and versioning on create', async () => {
    const t = await repo.create({ name: 'Root', content: 'c', parentTopicId: null })
    expect(t.version).toBe(1)
    expect(db.data.topicVersions).toHaveLength(1)
    expect(db.data.topicVersions[0].topicId).toBe(t.id)
  })

  test('update topic increments version and stores version snapshot', async () => {
    const t = await repo.create({ name: 'Root', content: 'c', parentTopicId: null })
    const updated = await repo.update({ id: t.id, name: 'Root v2', content: 'c2', parentTopicId: null })
    expect(updated.version).toBe(2)
    expect(db.data.topicVersions.filter((v: any) => v.topicId === t.id)).toHaveLength(2)
  })

  test('getTree returns recursive structure', async () => {
    const root = await repo.create({ name: 'Root', content: 'c', parentTopicId: null })
    const childA = await repo.create({ name: 'A', content: 'c', parentTopicId: root.id })
    await repo.create({ name: 'B', content: 'c', parentTopicId: root.id })
    await repo.create({ name: 'A1', content: 'c', parentTopicId: childA.id })

    const tree = await service.getTree(root.id)
    expect(tree.topic.id).toBe(root.id)
    expect(tree.children.length).toBe(2)
  })

  test('shortestPath finds path via BFS (up and down)', async () => {
    const r = await repo.create({ name: 'Root', content: 'c', parentTopicId: null })
    const a = await repo.create({ name: 'A', content: 'c', parentTopicId: r.id })
    const b = await repo.create({ name: 'B', content: 'c', parentTopicId: r.id })
    const a1 = await repo.create({ name: 'A1', content: 'c', parentTopicId: a.id })
    const b1 = await repo.create({ name: 'B1', content: 'c', parentTopicId: b.id })

    const path = await service.shortestPath(a1.id, b1.id)
    expect(path[0]).toBe(a1.id)
    expect(path[path.length - 1]).toBe(b1.id)
  })

  test('getTreeComposite builds composite of topics', async () => {
    const root = await repo.create({ name: 'Root', content: 'c', parentTopicId: null })
    await repo.create({ name: 'Child', content: 'c', parentTopicId: root.id })
    const composite = await service.getTreeComposite(root.id)
    const json = composite.toJSON() as any
    expect(json.topic.id).toBe(root.id)
    expect(json.children.length).toBe(1)
  })
})



