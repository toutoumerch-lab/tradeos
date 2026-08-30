import * as reviewsService from './reviews.service.js'
import { sendSuccess } from '../../utils/response.js'

export async function listForFirm(req, res, next) {
  try {
    const reviews = await reviewsService.listForFirm(req.params.firmId)
    sendSuccess(res, reviews, 'Reviews fetched')
  } catch (err) {
    next(err)
  }
}

export async function create(req, res, next) {
  try {
    const review = await reviewsService.createReview(req.user.id, req.body)
    sendSuccess(res, review, 'Review published', 201)
  } catch (err) {
    next(err)
  }
}

export async function remove(req, res, next) {
  try {
    await reviewsService.deleteReview(req.params.id, req.user)
    sendSuccess(res, null, 'Review deleted')
  } catch (err) {
    next(err)
  }
}
