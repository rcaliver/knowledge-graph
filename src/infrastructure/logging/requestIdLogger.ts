import type { NextFunction, Request, Response } from 'express'
import { randomUUID } from 'node:crypto'

export function requestIdLogger(req: Request, res: Response, next: NextFunction) {
  const requestId = (req.headers['x-request-id'] as string | undefined) ?? randomUUID();
  (req as any).requestId = requestId
  res.setHeader('x-request-id', requestId)

  const start = Date.now()
  res.on('finish', () => {
    const durationMs = Date.now() - start
    console.log(
      JSON.stringify({
        level: 'info',
        requestId,
        method: req.method,
        path: req.originalUrl,
        status: res.statusCode,
        durationMs,
      })
    )
  })
  next()
}
