jest.mock('../../src/db.js', () => {
  const defaultData = { topics: [], topicVersions: [], resources: [], users: [] }
  const db = { data: defaultData, write: async () => {} }
  return { __esModule: true, default: db }
})

const { ResourceService } = require('../../src/domain/resources/services/ResourceService.js') as typeof import('../../src/domain/resources/services/ResourceService.js')
const { ResourceRepository } = require('../../src/infrastructure/persistence/lowdb/ResourceRepository.js') as typeof import('../../src/infrastructure/persistence/lowdb/ResourceRepository.js')
const db = (require('../../src/db.js') as any).default

describe('ResourceService', () => {
  const repo = new ResourceRepository()
  const service = new ResourceService(repo as any)

  beforeEach(async () => {
    db.data.resources = []
    await db.write()
  })

  test('create and getById', async () => {
    const created = await service.create({ topicId: 't1', url: 'https://example.com', description: 'desc', type: 'article' })
    const found = await service.getById(created.id)
    expect(found?.id).toBe(created.id)
  })

  test('getByTopic filters resources', async () => {
    const r1 = await service.create({ topicId: 't1', url: 'https://a.com', description: 'a', type: 'article' })
    await service.create({ topicId: 't2', url: 'https://b.com', description: 'b', type: 'video' })
    const list = await service.getByTopic('t1')
    expect(list.map((r: any) => r.id)).toContain(r1.id)
    expect(list.every((r: any) => r.topicId === 't1')).toBe(true)
  })

  test('update mutates provided fields only', async () => {
    const created = await service.create({ topicId: 't1', url: 'https://a.com', description: 'a', type: 'pdf' })
    const updated = await service.update({ id: created.id, description: 'new' })
    expect(updated.description).toBe('new')
    expect(updated.url).toBe('https://a.com')
  })

  test('delete removes resource', async () => {
    const created = await service.create({ topicId: 't1', url: 'https://a.com', description: 'a', type: 'pdf' })
    await service.delete(created.id)
    const found = await service.getById(created.id)
    expect(found).toBeNull()
  })
})



