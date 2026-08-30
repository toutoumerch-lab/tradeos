import prisma from '../../db/prisma.js'
import * as reviewModel from '../../db/models/review.model.js'
import { ConflictError, ForbiddenError, NotFoundError } from '../../utils/errors.js'

/**
 * Recompute a firm's cached rating aggregates.
 *
 * PropFirm.avgRating and totalReviews are denormalised so the listing endpoint
 * can sort by rating without joining every review. They are refreshed inside
 * the same transaction as the write that invalidated them, so the cache cannot
 * be left describing a review set that no longer exists.
 */
async function refreshFirmRating(tx, firmId) {
  const agg = await tx.review.aggregate({
    where: { firmId },
    _avg: { rating: true },
    _count: { rating: true },
  })

  await tx.propFirm.update({
    where: { id: firmId },
    data: {
      avgRating: agg._avg.rating ?? null,
      totalReviews: agg._count.rating,
    },
  })
}

export async function listForFirm(firmId) {
  return reviewModel.findByFirmId(firmId)
}

export async function createReview(userId, { firmId, rating, title, body }) {
  const firm = await prisma.propFirm.findFirst({
    where: { id: firmId, isActive: true },
    select: { id: true },
  })
  if (!firm) throw new NotFoundError('Prop firm not found')

  try {
    return await prisma.$transaction(async (tx) => {
      const review = await tx.review.create({
        data: { firmId, userId, rating, title: title || null, body: body || null },
        include: { user: { select: { id: true, username: true, avatarUrl: true } } },
      })
      await refreshFirmRating(tx, firmId)
      return review
    })
  } catch (err) {
    // @@unique([firmId, userId]) — one review per user per firm.
    if (err.code === 'P2002') {
      throw new ConflictError('You have already reviewed this firm')
    }
    throw err
  }
}

export async function deleteReview(reviewId, actor) {
  const review = await prisma.review.findUnique({
    where: { id: reviewId },
    select: { id: true, userId: true, firmId: true },
  })
  if (!review) throw new NotFoundError('Review not found')

  if (review.userId !== actor.id && actor.role !== 'ADMIN') {
    throw new ForbiddenError('You can only delete your own review')
  }

  await prisma.$transaction(async (tx) => {
    await tx.review.delete({ where: { id: reviewId } })
    await refreshFirmRating(tx, review.firmId)
  })
}
