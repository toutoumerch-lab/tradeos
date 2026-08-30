import * as authService from './auth.service.js'
import { sendSuccess } from '../../utils/response.js'
import { NotFoundError } from '../../utils/errors.js'

export async function register(req, res, next) {
  try {
    const result = await authService.register(req.body)
    sendSuccess(res, result, 'Account created', 201)
  } catch (err) {
    next(err)
  }
}

export async function login(req, res, next) {
  try {
    const result = await authService.login(req.body)
    sendSuccess(res, result, 'Signed in')
  } catch (err) {
    next(err)
  }
}

export async function me(req, res, next) {
  try {
    const user = await authService.getCurrentUser(req.user.id)
    if (!user) throw new NotFoundError('User not found')
    sendSuccess(res, user)
  } catch (err) {
    next(err)
  }
}
