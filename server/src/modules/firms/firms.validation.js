import Joi from 'joi'

export const listFirmsSchema = Joi.object({
  page:  Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
  q:     Joi.string().trim().max(100).allow('').optional(),
  country:       Joi.string().trim().max(60).optional(),
  challengeType: Joi.string()
    .valid('ONE_STEP', 'TWO_STEP', 'THREE_STEP', 'INSTANT_FUNDING')
    .optional(),
  minProfitSplit: Joi.number().min(0).max(100).optional(),
  maxFee:         Joi.number().integer().min(0).optional(),
  // Whitelisted so a caller cannot order by an arbitrary column.
  sort:  Joi.string()
    .valid('newest', 'rating', 'profitSplit', 'feeAsc', 'name')
    .default('newest'),
})

export const slugParamSchema = Joi.object({
  slug: Joi.string().trim().lowercase().max(120).required(),
})
