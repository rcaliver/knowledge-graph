jest.mock('../../src/db.js', () => {
  const defaultData = { topics: [], topicVersions: [], resources: [], users: [] }
  const db = { data: defaultData, write: async () => {} }
  return { __esModule: true, default: db }
})

const { UserService } = require('../../src/domain/users/services/UserService.js') as typeof import('../../src/domain/users/services/UserService.js')
const { UserRepository } = require('../../src/infrastructure/persistence/lowdb/UserRepository.js') as typeof import('../../src/infrastructure/persistence/lowdb/UserRepository.js')
const db = (require('../../src/db.js') as any).default

describe('UserService', () => {
  const repo = new UserRepository()
  const service = new UserService(repo as any)

  beforeEach(async () => {
    db.data.users = []
    await db.write()
  })

  test('create and getById', async () => {
    const user = await service.create({ name: 'Alice', email: 'alice@example.com', role: 'editor' })
    const found = await service.getById(user.id)
    expect(found?.email).toBe('alice@example.com')
  })

  test('getAll returns created users', async () => {
    await service.create({ name: 'Bob', email: 'bob@example.com', role: 'viewer' })
    const list = await service.getAll()
    expect(list.length).toBeGreaterThan(0)
  })

  test('cannot create with duplicate email', async () => {
    await service.create({ name: 'Dup', email: 'dup@example.com', role: 'admin' })
    await expect(service.create({ name: 'Dup2', email: 'dup@example.com', role: 'viewer' })).rejects.toThrow()
  })
})



