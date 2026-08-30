import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { config } from '../../config/index.js'
import * as userModel from '../../db/models/user.model.js'
import { ConflictError, UnauthorizedError } from '../../utils/errors.js'

const BCRYPT_ROUNDS = 12

/**
 * A syntactically valid bcrypt hash that no password matches.
 *
 * Compared against when no user is found, so that a missing account and a wrong
 * password cost the same time. Without it, login latency reveals which emails
 * are registered.
 */
const DUMMY_HASH = '$2a$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidinv'

function signToken({ id, role }) {
  return jwt.sign({ id, role }, config.jwt.secret, { expiresIn: config.jwt.expiresIn })
}

export async function register({ email, password, username, fullName }) {
  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS)

  try {
    // Let the unique constraint decide rather than checking first — a
    // check-then-insert leaves a window where two concurrent signups both pass.
    const user = await userModel.create({
      email,
      password: passwordHash,
      ...(username && { username }),
      ...(fullName && { fullName }),
    })
    return { user, token: signToken(user) }
  } catch (err) {
    if (err.code === 'P2002') {
      const field = err.meta?.target?.[0] === 'username' ? 'username' : 'email'
      throw new ConflictError(`That ${field} is already taken`)
    }
    throw err
  }
}

export async function login({ email, password }) {
  const user = await userModel.findByEmail(email)
  const valid = await bcrypt.compare(password, user?.password ?? DUMMY_HASH)

  if (!user || !valid) {
    throw new UnauthorizedError('Invalid email or password')
  }

  const { password: _password, ...safeUser } = user
  return { user: safeUser, token: signToken(safeUser) }
}

export async function getCurrentUser(userId) {
  return userModel.findById(userId)
}
