import * as firmModel from '../../db/models/firm.model.js'
import { NotFoundError } from '../../utils/errors.js'

/** Maps the whitelisted `sort` values onto Prisma orderBy clauses. */
const SORT_CLAUSES = {
  newest:      { createdAt: 'desc' },
  rating:      { avgRating: 'desc' },
  profitSplit: { profitSplit: 'desc' },
  feeAsc:      { challengeFee: 'asc' },
  name:        { name: 'asc' },
}

/**
 * Translate query parameters into a Prisma `where` clause.
 * Only fields named here can be filtered on.
 */
function buildWhere({ q, country, challengeType, minProfitSplit, maxFee }) {
  const where = {}

  if (q) {
    where.OR = [
      { name: { contains: q, mode: 'insensitive' } },
      { description: { contains: q, mode: 'insensitive' } },
    ]
  }
  if (country) where.country = country
  if (challengeType) where.challengeType = challengeType
  if (minProfitSplit !== undefined) where.profitSplit = { gte: minProfitSplit }
  if (maxFee !== undefined) where.challengeFee = { lte: maxFee }

  return where
}

export async function listFirms(query) {
  const { page, limit, sort } = query
  const where = buildWhere(query)

  // Counted and fetched together so pagination metadata matches the page.
  const [data, total] = await Promise.all([
    firmModel.findMany({
      where,
      limit,
      offset: (page - 1) * limit,
      orderBy: SORT_CLAUSES[sort],
    }),
    firmModel.count(where),
  ])

  return { data, total, page, limit }
}

export async function getFirmBySlug(slug) {
  const firm = await firmModel.findBySlug(slug)
  if (!firm) throw new NotFoundError(`No prop firm found for "${slug}"`)
  return firm
}
