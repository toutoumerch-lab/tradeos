import Joi from 'joi'

export const firmIdParamSchema = Joi.object({
  firmId: Joi.string().uuid().required(),
})

export const createReviewSchema = Joi.object({
  firmId: Joi.string().uuid().required(),
  rating: Joi.number().integer().min(1).max(5).required(),
  title:  Joi.string().trim().max(120).allow('').optional(),
  body:   Joi.string().trim().max(4000).allow('').optional(),
})

export const reviewIdParamSchema = Joi.object({
  id: Joi.string().uuid().required(),
})
