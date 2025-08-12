import { requirePermission } from '../../src/interfaces/http/middleware/permissions.js'
import type { Request, Response, NextFunction } from 'express'

function mockReq(role?: 'admin' | 'editor' | 'viewer') {
  return { user: role ? { id: 'u', role } : undefined } as unknown as Request
}
function mockRes() {
  return {} as Response
}
function mockNext(cb: (err?: any) => void): NextFunction {
  return ((err?: any) => cb(err)) as NextFunction
}

describe('requirePermission (Strategy)', () => {
  test('admin can do anything', (done) => {
    const mw = requirePermission('delete')
    mw(mockReq('admin'), mockRes(), mockNext((err) => {
      expect(err).toBeUndefined()
      done()
    }))
  })

  test('editor cannot delete', (done) => {
    const mw = requirePermission('delete')
    mw(mockReq('editor'), mockRes(), mockNext((err) => {
      expect(err).toBeTruthy()
      expect(err.status).toBe(403)
      done()
    }))
  })

  test('viewer can only read', (done) => {
    const canRead = requirePermission('read')
    const cannotCreate = requirePermission('create')
    canRead(mockReq('viewer'), mockRes(), mockNext((err) => {
      expect(err).toBeUndefined()
      cannotCreate(mockReq('viewer'), mockRes(), mockNext((err2) => {
        expect(err2).toBeTruthy()
        expect(err2.status).toBe(403)
        done()
      }))
    }))
  })
})



