import { Router } from 'express'
import * as controller from './users.controller.js'
import { validate } from '../../middleware/validate.middleware.js'
import { authMiddleware } from '../../middleware/auth.middleware.js'
import { updateProfileSchema, bookmarkSchema, firmIdParamSchema } from './users.validation.js'

const router = Router()

// Everything below acts on the caller's own account.
router.use(authMiddleware)

router.patch('/me', validate(updateProfileSchema), controller.updateProfile)
router.get('/me/bookmarks', controller.listBookmarks)
router.post('/me/bookmarks', validate(bookmarkSchema), controller.addBookmark)
router.delete('/me/bookmarks/:firmId', validate(firmIdParamSchema, 'params'), controller.removeBookmark)

export default router
