import { Router } from 'express'
import * as controller from './firms.controller.js'
import { validate } from '../../middleware/validate.middleware.js'
import { listFirmsSchema, slugParamSchema } from './firms.validation.js'

const router = Router()

router.get('/', validate(listFirmsSchema, 'query'), controller.list)
router.get('/:slug', validate(slugParamSchema, 'params'), controller.getBySlug)

export default router
