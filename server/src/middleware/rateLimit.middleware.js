import rateLimit from 'express-rate-limit'
import { config } from '../config/index.js'

/**
 * Default rate limiter — applied globally.
 * 100 requests per 15 minutes per IP.
 */
export const rateLimitMiddleware = rateLimit({
  windowMs:   config.rateLimit.windowMs,
  max:        config.rateLimit.max,
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    success: false,
    message: 'Too many requests — please slow down.',
  },
})

/**
 * Strict rate limiter — for auth endpoints (login, register).
 * 10 requests per 15 minutes per IP.
 */
export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders:   false,
  message: {
    success: false,
    message: 'Too many auth attempts — please try again later.',
  },
})
