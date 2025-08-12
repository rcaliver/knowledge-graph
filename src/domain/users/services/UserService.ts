import { CreateUserInput, IUser } from '../entities/User.js'
import { IUserRepository } from '../repositories/IUserRepository.js'
import { AbstractService } from '../../../core/AbstractService.js'

export class UserService extends AbstractService<IUser, CreateUserInput> {
  constructor(private readonly userRepository: IUserRepository) {
    super()
  }

  getAll(): Promise<IUser[]> {
    return this.userRepository.findAll()
  }

  getById(id: string): Promise<IUser | null> {
    return this.userRepository.findById(id)
  }

  create(input: CreateUserInput): Promise<IUser> {
    return this.userRepository.create(input)
  }
}
