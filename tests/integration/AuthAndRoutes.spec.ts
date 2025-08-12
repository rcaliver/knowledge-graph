jest.mock('../../src/db.js', () => {
  const defaultData = { topics: [], topicVersions: [], resources: [], users: [] }
  const db = { data: defaultData, write: async () => {} }
  return { __esModule: true, default: db }
})
jest.mock('../../src/db.js', () => {
  const defaultData = { topics: [], topicVersions: [], resources: [], users: [] }
  const db = { data: defaultData, write: async () => {} }
  return { __esModule: true, default: db }
})

jest.mock('jose', () => {
  class MockSignJWT {
    private payload: any
    constructor(payload: any) {
      this.payload = payload
    }
    setProtectedHeader() { return this }
    setIssuedAt() { return this }
    setExpirationTime() { return this }
    async sign() { return `token-${this.payload.sub}` }
  }
  async function jwtVerify(token: string) {
    const sub = token.startsWith('token-') ? token.slice('token-'.length) : 'unknown'
    return { payload: { sub } }
  }
  return { __esModule: true, SignJWT: MockSignJWT, jwtVerify }
})

const http = require('supertest')
const { buildApp } = require('../../src/app.js') as typeof import('../../src/app.js')
const mockDb = (require('../../src/db.js') as any).default

describe('Integration: Auth + RBAC + Topics', () => {
  const app = buildApp()

  beforeEach(async () => {
    mockDb.data.users = []
    mockDb.data.topics = []
    mockDb.data.topicVersions = []
    mockDb.data.resources = []
    await mockDb.write()
  })

  async function seedAndLogin(role: 'admin' | 'editor' | 'viewer') {
    const email = `${role}@example.com`
    mockDb.data.users.push({ id: role, name: role, email, role, createdAt: new Date() })
    await mockDb.write()
    const login = await http(app).post('/auth/login').send({ email })
    return login.body.token as string
  }

  test('viewer cannot create topic', async () => {
    const token = await seedAndLogin('viewer')
    const res = await http(app)
      .post('/topics')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Topic Viewer', content: 'content', parentTopicId: null })
    expect(res.status).toBe(403)
  })

  test('editor can create and update topic, cannot delete', async () => {
    const token = await seedAndLogin('editor')
    const created = await http(app)
      .post('/topics')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Topic Editor', content: 'content', parentTopicId: null })
    expect(created.status).toBe(201)
    const id = created.body.data.id as string

    const updated = await http(app)
      .put(`/topics/${id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Topic Editor 2', content: 'content-2', parentTopicId: null })
    expect(updated.status).toBe(200)

    const del = await http(app)
      .delete(`/topics/${id}`)
      .set('Authorization', `Bearer ${token}`)
    expect(del.status).toBe(403)
  })

  test('admin can delete topic', async () => {
    const token = await seedAndLogin('admin')
    const created = await http(app)
      .post('/topics')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Topic Admin', content: 'content', parentTopicId: null })
    const id = created.body.data.id as string

    const del = await http(app)
      .delete(`/topics/${id}`)
      .set('Authorization', `Bearer ${token}`)
    expect(del.status).toBe(204)
  })

  test('get tree and shortest path endpoints', async () => {
    const token = await seedAndLogin('admin')
    const root = await http(app)
      .post('/topics')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Root Topic', content: 'content', parentTopicId: null })

    const a = await http(app)
      .post('/topics')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Alpha', content: 'content', parentTopicId: root.body.data.id })
    const b = await http(app)
      .post('/topics')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Beta', content: 'content', parentTopicId: root.body.data.id })
    const a1 = await http(app)
      .post('/topics')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Alpha-1', content: 'content', parentTopicId: a.body.data.id })
    const b1 = await http(app)
      .post('/topics')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Beta-1', content: 'content', parentTopicId: b.body.data.id })

    const tree = await http(app)
      .get(`/topics/${root.body.data.id}/tree`)
      .set('Authorization', `Bearer ${token}`)
    expect(tree.status).toBe(200)
    expect(tree.body.data.topic.id).toBe(root.body.data.id)

    const path = await http(app)
      .get(`/topics/path?from=${root.body.data.id}&to=${root.body.data.id}`)
      .set('Authorization', `Bearer ${token}`)
    expect(path.status).toBe(200)
    expect(path.body.data).toEqual([root.body.data.id])
  })
})



