import Joi from 'joi'

export const registerSchema = Joi.object({
  email:    Joi.string().email().lowercase().trim().required(),
  password: Joi.string().min(8).max(200).required(),
  username: Joi.string().alphanum().min(3).max(30).optional(),
  fullName: Joi.string().trim().max(100).optional(),
})

export const loginSchema = Joi.object({
  email:    Joi.string().email().lowercase().trim().required(),
  password: Joi.string().required(),
})
