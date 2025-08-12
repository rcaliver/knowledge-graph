import type { Request, Response } from 'express'
import type { CreateUserInput } from '../../../domain/users/entities/User.js'
import { UserService } from '../../../domain/users/services/UserService.js'
import { AppError, AppErrorCode } from '../../../domain/shared/AppError.js'

export class UserController {
  constructor(private readonly userService: UserService) {}

  getAll = async (req: Request, res: Response) => {
    const users = await this.userService.getAll()

    return res.status(200).json({ data: users })
  }

  create = async (req: Request, res: Response) => {
    const { name, email, role }: CreateUserInput = req.body
    const user = await this.userService.create({ name, email, role })

    return res.status(201).json({ data: user })
  }

  getById = async (req: Request, res: Response) => {
    const { id = '' } = req.params
    const user = await this.userService.getById(id)

    if (!user) {
      throw new AppError(404, 'User not found', AppErrorCode.NOT_FOUND)
    }

    return res.status(200).json({ data: user })
  }
}
