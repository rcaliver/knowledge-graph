import db from '../../../db.js'
import type { IUserRepository } from '../../../domain/users/repositories/IUserRepository.js'
import type { CreateUserInput, IUser } from '../../../domain/users/entities/User.js'
import { User } from '../../../domain/users/entities/User.js'
import { AbstractRepository } from '../../../core/AbstractRepository.js'

export class UserRepository extends AbstractRepository<IUser, CreateUserInput> implements IUserRepository {
  async findAll(): Promise<IUser[]> {
    return db.data.users
  }

  async findById(id: string): Promise<IUser | null> {
    return db.data.users.find((u: IUser) => u.id === id) ?? null
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return db.data.users.find((u: IUser) => u.email === email) ?? null
  }

  async create(input: CreateUserInput): Promise<IUser> {
    const exists = await this.findByEmail(input.email)
    if (exists) throw new Error('Email already in use')

    const user = User.create(input)
    db.data.users.push(user)

    await db.write()

    return user
  }
}
