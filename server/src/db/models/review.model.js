import prisma from '../prisma.js'

/**
 * Review model layer — wraps Prisma queries for the Review entity.
 */

/**
 * Fetch all reviews for a firm, including the reviewer's public profile.
 * @param {string} firmId
 */
export async function findByFirmId(firmId) {
  return prisma.review.findMany({
    where: { firmId },
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { id: true, username: true, avatarUrl: true } },
    },
  })
}

/**
 * Compute the aggregate rating stats for a firm.
 * Returns { _avg: { rating }, _count: { rating } }
 * @param {string} firmId
 */
export async function getAggregate(firmId) {
  return prisma.review.aggregate({
    where: { firmId },
    _avg:   { rating: true },
    _count: { rating: true },
  })
}

/**
 * Create a new review. Throws P2002 if user already reviewed this firm.
 * @param {{ firmId: string, userId: string, rating: number, title?: string, body?: string }} data
 */
export async function create(data) {
  return prisma.review.create({
    data,
    include: { user: { select: { id: true, username: true, avatarUrl: true } } },
  })
}

/**
 * Delete a review by ID (only owner or admin should call this).
 * @param {string} id
 */
export async function deleteById(id) {
  return prisma.review.delete({ where: { id } })
}
