import type { NextFunction, Request, Response } from 'express'
import { AppError } from '../../domain/shared/AppError.js'

export function errorHandler(err: unknown, req: Request, res: Response, _next: NextFunction) {
  const requestId = (req as any).requestId

  if (err instanceof AppError) {
    const { status, code, message, details } = err

    return res.status(status).json({
      code,
      message,
      details,
      requestId,
    })
  }

  return res.status(500).json({
    code: 'INTERNAL_SERVER_ERROR',
    message: 'Unexpected error',
    requestId,
  })
}
