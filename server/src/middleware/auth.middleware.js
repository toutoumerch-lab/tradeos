import jwt from 'jsonwebtoken'
import { config } from '../config/index.js'
import { AppError } from '../utils/errors.js'

/**
 * Protect a route — requires a valid Bearer JWT.
 * Attaches decoded payload to req.user.
 */
export function authMiddleware(req, _res, next) {
  const authHeader = req.headers.authorization
  if (!authHeader?.startsWith('Bearer ')) {
    return next(new AppError('Authentication required', 401))
  }

  const token = authHeader.split(' ')[1]
  try {
    req.user = jwt.verify(token, config.jwt.secret)
    next()
  } catch {
    next(new AppError('Invalid or expired token', 401))
  }
}

/**
 * Optionally authenticate — does NOT block if no token provided.
 * Useful for public endpoints that have enriched behaviour for logged-in users.
 */
export function optionalAuth(req, _res, next) {
  const authHeader = req.headers.authorization
  if (authHeader?.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1]
    try {
      req.user = jwt.verify(token, config.jwt.secret)
    } catch { /* ignore */ }
  }
  next()
}

/**
 * Role guard — restrict to specific roles.
 * Must be used AFTER authMiddleware.
 * @param  {...string} roles
 */
export const requireRole = (...roles) => (req, _res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(new AppError('Insufficient permissions', 403))
  }
  next()
}
