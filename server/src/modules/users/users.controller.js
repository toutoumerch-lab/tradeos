import * as usersService from './users.service.js'
import { sendSuccess } from '../../utils/response.js'

export async function updateProfile(req, res, next) {
  try {
    const user = await usersService.updateProfile(req.user.id, req.body)
    sendSuccess(res, user, 'Profile updated')
  } catch (err) {
    next(err)
  }
}

export async function listBookmarks(req, res, next) {
  try {
    const bookmarks = await usersService.listBookmarks(req.user.id)
    sendSuccess(res, bookmarks, 'Bookmarks fetched')
  } catch (err) {
    next(err)
  }
}

export async function addBookmark(req, res, next) {
  try {
    await usersService.addBookmark(req.user.id, req.body.firmId)
    sendSuccess(res, null, 'Firm bookmarked', 201)
  } catch (err) {
    next(err)
  }
}

export async function removeBookmark(req, res, next) {
  try {
    await usersService.removeBookmark(req.user.id, req.params.firmId)
    sendSuccess(res, null, 'Bookmark removed')
  } catch (err) {
    next(err)
  }
}
