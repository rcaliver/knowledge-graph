import type { Request, Response } from 'express'
import { SignJWT, jwtVerify } from 'jose'
import db from '../../../db.js'
import type { IUser } from '../../../domain/users/entities/User.js'

const alg = 'HS256'
const secret = new TextEncoder().encode(process.env.JWT_SECRET ?? 'dev-secret')

export class AuthController {
  login = async (req: Request, res: Response) => {
    const { email } = req.body as { email?: string }
    
    if (!email) {
      return res.status(400).json({ error: 'email is required' })
    }
    
    const user = db.data.users.find((u: IUser) => u.email === email)
    
    if (!user) {
      return res.status(401).json({ error: 'invalid credentials' })
    }

    const token = await new SignJWT({ sub: user.id, role: user.role })
      .setProtectedHeader({ alg })
      .setIssuedAt()
      .setExpirationTime('1h')
      .sign(secret)

    return res.status(200).json({ token })
  }

  me = async (req: Request, res: Response) => {
    const auth = req.header('authorization')

    if (!auth?.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'missing bearer token' })
    }

    const token = auth.slice('Bearer '.length)
    
    try {
      const { payload } = await jwtVerify(token, secret, { algorithms: [alg] })
      const userId = String(payload.sub)
      const user = db.data.users.find((u: IUser) => u.id === userId)

      if (!user) {
        return res.status(401).json({ error: 'invalid token' })
      }

      return res.status(200).json({ data: { id: user.id, email: user.email, role: user.role, name: user.name } })
    } catch {
      return res.status(401).json({ error: 'invalid token' })
    }
  }
}
