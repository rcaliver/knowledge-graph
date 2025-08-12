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

describe('Integration: Topics error cases', () => {
  const app = buildApp()

  beforeEach(async () => {
    db.data.users = []
    db.data.topics = []
    db.data.topicVersions = []
    await db.write()
  })

  async function loginAdmin() {
    const email = `admin@ex.com`
    db.data.users.push({ id: 'admin', name: 'admin', email, role: 'admin', createdAt: new Date() })
    await db.write()
    const res = await http(app).post('/auth/login').send({ email })
    return res.body.token as string
  }

  test('create with non-existent parent returns 404', async () => {
    const token = await loginAdmin()
    const res = await http(app)
      .post('/topics')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'TopicX', content: 'c', parentTopicId: '00000000-0000-0000-0000-000000000000' })
    expect(res.status).toBe(404)
  })

  test('get topic at missing version returns 404', async () => {
    const token = await loginAdmin()
    const created = await http(app)
      .post('/topics')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'TopicX', content: 'c', parentTopicId: null })
    const id = created.body.data.id
    const res = await http(app)
      .get(`/topics/${id}?version=999`)
      .set('Authorization', `Bearer ${token}`)
    expect(res.status).toBe(404)
  })

  test('shortest path not found returns 404', async () => {
    const token = await loginAdmin()
    const a = await http(app)
      .post('/topics')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Axx', content: 'c', parentTopicId: null })
    const b = await http(app)
      .post('/topics')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Bxx', content: 'c', parentTopicId: null })
    const res = await http(app)
      .get(`/topics/path?from=${a.body.data.id}&to=${b.body.data.id}`)
      .set('Authorization', `Bearer ${token}`)
    expect(res.status).toBe(404)
  })

  test('list versions returns all snapshots', async () => {
    const token = await loginAdmin()
    const created = await http(app)
      .post('/topics')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'TopicX', content: 'c', parentTopicId: null })
    const id = created.body.data.id
    const updated = await http(app)
      .put(`/topics/${id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'T2x', content: 'c2', parentTopicId: null })
    const list = await http(app)
      .get(`/topics/${id}/versions`)
      .set('Authorization', `Bearer ${token}`)
    expect(list.status).toBe(200)
    expect(list.body.data.length).toBe(2)
  })
})



