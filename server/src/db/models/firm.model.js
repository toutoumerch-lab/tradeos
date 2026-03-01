import prisma from '../prisma.js'

/**
 * PropFirm model layer — wraps Prisma queries for the PropFirm entity.
 *
 * Services call these functions rather than prisma.propFirm.* directly,
 * which keeps business logic decoupled from the ORM and makes testing easier.
 */

/**
 * Fetch a paginated list of active prop firms.
 * @param {{ limit?: number, offset?: number, where?: object, orderBy?: object }} opts
 */
export async function findMany({ limit = 20, offset = 0, where = {}, orderBy = { createdAt: 'desc' } } = {}) {
  return prisma.propFirm.findMany({
    where: { isActive: true, ...where },
    orderBy,
    take: limit,
    skip: offset,
    select: {
      id: true, slug: true, name: true, logoUrl: true, country: true,
      challengeType: true, profitTarget: true, maxDailyLoss: true,
      maxTotalLoss: true, profitSplit: true, challengeFee: true,
      payoutFrequency: true, avgRating: true, totalReviews: true,
    },
  })
}

/**
 * Count active firms (for pagination).
 * @param {object} where
 */
export async function count(where = {}) {
  return prisma.propFirm.count({ where: { isActive: true, ...where } })
}

/**
 * Fetch a single firm by its unique slug, including review summary.
 * Returns null if not found or inactive.
 * @param {string} slug
 */
export async function findBySlug(slug) {
  return prisma.propFirm.findFirst({
    where: { slug, isActive: true },
    include: {
      reviews: {
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: { user: { select: { username: true, avatarUrl: true } } },
      },
    },
  })
}

/**
 * Fetch multiple firms by their IDs (for compare engine).
 * @param {string[]} ids
 */
export async function findManyByIds(ids) {
  return prisma.propFirm.findMany({
    where: { id: { in: ids }, isActive: true },
  })
}

/**
 * Create a new prop firm (admin only).
 * @param {object} data
 */
export async function create(data) {
  return prisma.propFirm.create({ data })
}

/**
 * Update a firm by ID.
 * @param {string} id
 * @param {object} data
 */
export async function updateById(id, data) {
  return prisma.propFirm.update({ where: { id }, data })
}

/**
 * Soft-delete a firm (set isActive = false).
 * @param {string} id
 */
export async function deactivate(id) {
  return prisma.propFirm.update({ where: { id }, data: { isActive: false } })
}
