import type { NextFunction, Request, Response } from 'express'
import type { ZodSchema } from 'zod'
import { AppError, AppErrorCode } from '../../../domain/shared/AppError.js'

export function validateBody(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body)

    if (!result.success) {
      return next(new AppError(400, 'Validation error', AppErrorCode.BAD_REQUEST, result.error.format()))
    }

    req.body = result.data
    next()
  }
}

export function validateParams(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.params)

    if (!result.success) {
      return next(new AppError(400, 'Validation error', AppErrorCode.BAD_REQUEST, result.error.format()))
    }

    (req as any).params = result.data
    next()
  }
}

export function validateQuery(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.query)

    if (!result.success) {
      return next(new AppError(400, 'Validation error', AppErrorCode.BAD_REQUEST, result.error.format()))
    }

    (req as any).query = result.data
    next()
  }
}
