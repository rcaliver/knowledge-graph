import { randomUUID } from 'node:crypto'

export type UserRole = 'admin' | 'editor' | 'viewer'

export interface IUser {
  id: string
  name: string
  email: string
  role: UserRole
  createdAt: Date
}

export interface CreateUserInput {
  id?: string
  name: string
  email: string
  role: UserRole
  createdAt?: Date
}

export class User implements IUser {
  public readonly id: string
  public readonly name: string
  public readonly email: string
  public readonly role: UserRole
  public readonly createdAt: Date

  private constructor(props: IUser) {
    this.id = props.id
    this.name = props.name
    this.email = props.email
    this.role = props.role
    this.createdAt = props.createdAt
  }

  public static create(input: CreateUserInput): User {
    const { id, name, email, role, createdAt } = input

    return new User({
      id: id ?? randomUUID(),
      name,
      email,
      role,
      createdAt: createdAt ?? new Date(),
    })
  }
}
