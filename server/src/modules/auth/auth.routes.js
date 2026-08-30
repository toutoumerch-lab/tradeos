import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import * as controller from './auth.controller.js'
import { validate } from '../../middleware/validate.middleware.js'
import { authMiddleware } from '../../middleware/auth.middleware.js'
import { registerSchema, loginSchema } from './auth.validation.js'

const router = Router()

// Credential endpoints get a much tighter budget than the global limiter.
const credentialLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many attempts, please try again later' },
})

router.post('/register', credentialLimiter, validate(registerSchema), controller.register)
router.post('/login',    credentialLimiter, validate(loginSchema),    controller.login)
router.get('/me',        authMiddleware,                              controller.me)

export default router
