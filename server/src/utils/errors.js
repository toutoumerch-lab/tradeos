/**
 * Custom error classes.
 *
 * AppError — operational error, safe to expose to clients.
 * Usage: throw new AppError('Not found', 404)
 */
export class AppError extends Error {
  /**
   * @param {string} message
   * @param {number} statusCode
   * @param {Array}  [errors]    — field-level validation errors
   */
  constructor(message, statusCode = 500, errors = null) {
    super(message)
    this.name        = 'AppError'
    this.statusCode  = statusCode
    this.isOperational = true
    this.errors      = errors

    // Maintain proper stack trace in V8
    Error.captureStackTrace(this, this.constructor)
  }
}

/** 400 Bad Request */
export class BadRequestError extends AppError {
  constructor(message = 'Bad Request', errors = null) {
    super(message, 400, errors)
    this.name = 'BadRequestError'
  }
}

/** 401 Unauthorized */
export class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required') {
    super(message, 401)
    this.name = 'UnauthorizedError'
  }
}

/** 403 Forbidden */
export class ForbiddenError extends AppError {
  constructor(message = 'Insufficient permissions') {
    super(message, 403)
    this.name = 'ForbiddenError'
  }
}

/** 404 Not Found */
export class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(message, 404)
    this.name = 'NotFoundError'
  }
}

/** 409 Conflict */
export class ConflictError extends AppError {
  constructor(message = 'Resource already exists') {
    super(message, 409)
    this.name = 'ConflictError'
  }
}
