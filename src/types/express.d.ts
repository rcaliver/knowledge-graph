import type { UserRole } from '../../domain/users/entities/User.js'

declare global {
  namespace Express {
    interface User {
      id: string
      role: UserRole
    }
    interface Request {
      user?: User
    }
  }
}

export {}
