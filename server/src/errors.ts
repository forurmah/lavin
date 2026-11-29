import type { ErrorRequestHandler } from 'express'
import { ZodError } from 'zod'

/** An error we throw on purpose, with the status code the browser should get. */
export class HttpError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

/** Errors from Express itself (e.g. a missing /uploads file) carry a numeric `status`. */
function clientStatus(err: unknown): number | null {
  if (typeof err === 'object' && err !== null && 'status' in err && typeof err.status === 'number') {
    return err.status >= 400 && err.status < 500 ? err.status : null
  }
  return null
}

/**
 * Turns every error into a small JSON response.
 * 400 bad input · 404 not found · 500 anything else.
 * The browser never sees SQL text or a stack trace; the details only go to the server log.
 */
export const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  if (err instanceof ZodError) {
    res.status(400).json({
      error: 'bad_request',
      issues: err.issues.map((issue) => ({ field: issue.path.join('.'), message: issue.message })),
    })
    return
  }

  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.status === 404 ? 'not_found' : 'bad_request', message: err.message })
    return
  }

  const status = clientStatus(err)
  if (status) {
    res.status(status).json({ error: status === 404 ? 'not_found' : 'bad_request' })
    return
  }

  console.error(`[api] ${req.method} ${req.originalUrl} failed:`, err instanceof Error ? err.message : err)
  res.status(500).json({ error: 'internal_error' })
}
