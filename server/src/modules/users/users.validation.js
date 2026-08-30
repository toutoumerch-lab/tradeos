import Joi from 'joi'

export const updateProfileSchema = Joi.object({
  username:  Joi.string().alphanum().min(3).max(30).optional(),
  fullName:  Joi.string().trim().max(100).allow('').optional(),
  avatarUrl: Joi.string().uri().max(500).allow('').optional(),
}).min(1)

export const firmIdParamSchema = Joi.object({
  firmId: Joi.string().uuid().required(),
})

export const bookmarkSchema = Joi.object({
  firmId: Joi.string().uuid().required(),
})
