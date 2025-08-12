import type { NextFunction, Request, Response } from 'express'
import { AppError, AppErrorCode } from '../../../domain/shared/AppError.js'
import { Action, PermissionContext } from '../../../infrastructure/permissions/PermissionStrategy.js'
import { PermissionStrategyFactory } from '../../../infrastructure/permissions/PermissionStrategyFactory.js'

export function requirePermission(action: Action) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const role = req.user?.role
    const strategy = PermissionStrategyFactory.create(role)
    
    if (!strategy) return next(new AppError(401, 'Unauthorized', AppErrorCode.UNAUTHORIZED))
    
    const context = new PermissionContext(strategy)
    
    if (!context.can(action)) {
      return next(new AppError(403, 'Forbidden', AppErrorCode.FORBIDDEN))
    }

    next()
  }
}
