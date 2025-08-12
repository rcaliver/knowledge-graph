import express from 'express'
import routes from './interfaces/http/routes/index.js'
import { AppError, AppErrorCode } from './domain/shared/AppError.js'
import { auth } from './interfaces/http/middleware/auth.js'
import { errorHandler } from './domain/shared/errorHandler.js'
import { requestIdLogger } from './infrastructure/logging/requestIdLogger.js'

export function buildApp() {
  const app = express()
  app.use(express.json())
  app.use(express.urlencoded({ extended: true }))
  app.use(requestIdLogger)
  app.use(auth)
  app.use(routes)
  app.use((_req, _res, next) => next(new AppError(404, 'Route not found', AppErrorCode.NOT_FOUND)))
  app.use(errorHandler)
  return app
}
