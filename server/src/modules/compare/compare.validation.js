import Joi from 'joi'

export const compareSchema = Joi.object({
  // Two firms is the minimum for a comparison; beyond four the table stops
  // being readable on any real screen.
  firmIds: Joi.array()
    .items(Joi.string().uuid())
    .min(2)
    .max(4)
    .unique()
    .required(),
})
