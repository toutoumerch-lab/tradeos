import { Router } from 'express'
import * as controller from './compare.controller.js'
import { validate } from '../../middleware/validate.middleware.js'
import { compareSchema } from './compare.validation.js'

const router = Router()

router.post('/', validate(compareSchema), controller.compare)

export default router
