jest.mock('../../src/db.js', () => {
  const defaultData = { topics: [], topicVersions: [], resources: [], users: [] }
  const db = { data: defaultData, write: async () => {} }
  return { __esModule: true, default: db }
})
jest.mock('jose', () => {
  class MockSignJWT {
    private payload: any
    constructor(payload: any) { this.payload = payload }
    setProtectedHeader() { return this }
    setIssuedAt() { return this }
    setExpirationTime() { return this }
    async sign() { return `token-${this.payload.sub}` }
  }
  async function jwtVerify(token: string) { return { payload: { sub: token.replace('token-','') } } }
  return { __esModule: true, SignJWT: MockSignJWT, jwtVerify }
})

const http = require('supertest')
const { buildApp } = require('../../src/app.js') as typeof import('../../src/app.js')
const db = (require('../../src/db.js') as any).default

describe('Integration: Users and Resources', () => {
  const app = buildApp()

  beforeEach(async () => {
    db.data.users = []
    db.data.topics = []
    db.data.topicVersions = []
    db.data.resources = []
    await db.write()
  })

  async function loginAs(role: 'admin' | 'editor' | 'viewer') {
    const email = `${role}@ex.com`
    db.data.users.push({ id: role, name: role, email, role, createdAt: new Date() })
    await db.write()
    const res = await http(app).post('/auth/login').send({ email })
    return res.body.token as string
  }

  test('users CRUD minimal (create + get)', async () => {
    const res = await http(app).post('/users').send({ name: 'User', email: 'u@ex.com', role: 'viewer' })
    expect(res.status).toBe(201)
    const token = (await loginAs('admin'))
    const list = await http(app).get('/users').set('Authorization', `Bearer ${token}`)
    expect(list.status).toBe(200)
    const byId = await http(app).get(`/users/${res.body.data.id}`).set('Authorization', `Bearer ${token}`)
    expect(byId.status).toBe(200)
  })

  test('resources CRUD with RBAC', async () => {
    const token = await loginAs('editor')
    const topic = await http(app)
      .post('/topics')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Topic', content: 'c', parentTopicId: null })
    const topicId = topic.body.data.id

    const created = await http(app)
      .post('/resources')
      .set('Authorization', `Bearer ${token}`)
      .send({ topicId, url: 'https://ex.com', description: 'd', type: 'article' })
    expect(created.status).toBe(201)
    const id = created.body.data.id

    const fetched = await http(app).get(`/resources/${id}`).set('Authorization', `Bearer ${token}`)
    expect(fetched.status).toBe(200)

    const list = await http(app).get(`/topics/${topicId}/resources`).set('Authorization', `Bearer ${token}`)
    expect(list.status).toBe(200)
    expect(list.body.data.length).toBe(1)

    const updated = await http(app)
      .put(`/resources/${id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ description: 'new' })
    expect(updated.status).toBe(200)

    const adminToken = await loginAs('admin')
    const deleted = await http(app)
      .delete(`/resources/${id}`)
      .set('Authorization', `Bearer ${adminToken}`)
    expect(deleted.status).toBe(204)
  })
})



