import { Router } from 'express'
import * as controller from './reviews.controller.js'
import { validate } from '../../middleware/validate.middleware.js'
import { authMiddleware } from '../../middleware/auth.middleware.js'
import {
  firmIdParamSchema,
  createReviewSchema,
  reviewIdParamSchema,
} from './reviews.validation.js'

const router = Router()

router.get('/firm/:firmId', validate(firmIdParamSchema, 'params'), controller.listForFirm)
router.post('/', authMiddleware, validate(createReviewSchema), controller.create)
router.delete('/:id', authMiddleware, validate(reviewIdParamSchema, 'params'), controller.remove)

export default router
