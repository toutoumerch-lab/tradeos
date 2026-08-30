import * as userModel from '../../db/models/user.model.js'
import prisma from '../../db/prisma.js'
import { ConflictError, NotFoundError } from '../../utils/errors.js'

export async function updateProfile(userId, data) {
  try {
    return await userModel.updateById(userId, data)
  } catch (err) {
    if (err.code === 'P2002') throw new ConflictError('That username is already taken')
    if (err.code === 'P2025') throw new NotFoundError('User not found')
    throw err
  }
}

export async function listBookmarks(userId) {
  return userModel.findBookmarks(userId)
}

export async function addBookmark(userId, firmId) {
  const firm = await prisma.propFirm.findFirst({
    where: { id: firmId, isActive: true },
    select: { id: true },
  })
  if (!firm) throw new NotFoundError('Prop firm not found')

  // upsert, so bookmarking twice is idempotent rather than a 409.
  return userModel.addBookmark(userId, firmId)
}

export async function removeBookmark(userId, firmId) {
  const { count } = await userModel.removeBookmark(userId, firmId)
  if (count === 0) throw new NotFoundError('Bookmark not found')
}
