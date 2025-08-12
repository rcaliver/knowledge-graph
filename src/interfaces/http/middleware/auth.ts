import type { NextFunction, Request, Response } from 'express'
import { jwtVerify } from 'jose'
import db from '../../../db.js'
import type { IUser } from '../../../domain/users/entities/User.js'

const alg = 'HS256'
const secret = new TextEncoder().encode(process.env.JWT_SECRET ?? 'dev-secret')

export async function auth(req: Request, _res: Response, next: NextFunction) {
  const auth = req.header('Authorization')
  
  if (!auth?.startsWith('Bearer ')) {
    return next()
  }
  
  const token = auth.slice('Bearer '.length)
  
  if (!token) {
    return next()
  }

  try {
    const { payload } = await jwtVerify(token, secret, { algorithms: [alg] })
    const userId = String(payload.sub)
    const user = db.data.users.find((user: IUser) => user.id === userId) ?? null

    if (user) {
      req.user = { id: user.id, role: user.role }
    }
  } catch {
    return next()
  }

  next()
}
