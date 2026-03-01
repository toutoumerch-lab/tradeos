import { AppError } from '../utils/errors.js'

/**
 * Route validation middleware factory.
 *
 * Usage:
 *   import Joi from 'joi'
 *   import { validate } from '../middleware/validate.middleware.js'
 *
 *   const schema = Joi.object({ email: Joi.string().email().required() })
 *   router.post('/login', validate(schema), authController.login)
 *
 * @param {import('joi').Schema} schema
 * @param {'body'|'query'|'params'} source
 */
export function validate(schema, source = 'body') {
  return (req, _res, next) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      stripUnknown: true,
    })

    if (error) {
      const errors = error.details.map((d) => ({
        field:   d.path.join('.'),
        message: d.message.replace(/['"]/g, ''),
      }))
      return next(new AppError('Validation failed', 400, errors))
    }

    req[source] = value
    next()
  }
}
