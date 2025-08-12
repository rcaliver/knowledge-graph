import type { CreateUserInput, IUser } from '../entities/User.js'

export interface IUserRepository {
  findAll(): Promise<IUser[]>
  findById(id: string): Promise<IUser | null>
  findByEmail(email: string): Promise<IUser | null>
  create(input: CreateUserInput): Promise<IUser>
}
