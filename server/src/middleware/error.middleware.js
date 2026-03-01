import logger from '../utils/logger.js'
import { AppError } from '../utils/errors.js'

/**
 * Global Express error handler.
 *
 * Catches all errors passed via next(err).
 * Returns a consistent JSON error envelope to the client.
 *
 * Distinguishes between:
 *  - Operational AppErrors (expected, safe to expose)
 *  - Unknown/programmer errors (mask details in production)
 */
// eslint-disable-next-line no-unused-vars
export function errorMiddleware(err, _req, res, _next) {
  // Known operational errors
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      ...(err.errors && { errors: err.errors }),
    })
  }

  // Joi validation errors (from validate middleware)
  if (err.isJoi) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: err.details.map((d) => ({ field: d.path.join('.'), message: d.message })),
    })
  }

  // Unknown errors — log full error, hide details in production
  logger.error('[Error]', err)
  const isDev = process.env.NODE_ENV !== 'production'
  return res.status(500).json({
    success: false,
    message: isDev ? err.message : 'Internal server error',
    ...(isDev && { stack: err.stack }),
  })
}
