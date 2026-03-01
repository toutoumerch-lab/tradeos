import prisma from '../prisma.js'

/**
 * User model layer — wraps Prisma queries for the User entity.
 *
 * IMPORTANT: Never return the `password` field to the client.
 * Use the `safeSelect` constant for public queries.
 */

/** Fields safe to return to the client (no password). */
const safeSelect = {
  id: true, email: true, username: true, fullName: true,
  role: true, avatarUrl: true, createdAt: true,
}

/**
 * Find a user by email — includes password for auth verification.
 * @param {string} email
 */
export async function findByEmail(email) {
  return prisma.user.findUnique({ where: { email } })
}

/**
 * Find a user by ID — safe fields only (no password).
 * @param {string} id
 */
export async function findById(id) {
  return prisma.user.findUnique({ where: { id }, select: safeSelect })
}

/**
 * Create a new user. Password must already be hashed before calling.
 * @param {{ email: string, password: string, username?: string, fullName?: string }} data
 */
export async function create(data) {
  return prisma.user.create({
    data,
    select: safeSelect,
  })
}

/**
 * Update a user by ID. Returns safe fields only.
 * @param {string} id
 * @param {object} data
 */
export async function updateById(id, data) {
  return prisma.user.update({
    where: { id },
    data,
    select: safeSelect,
  })
}

/**
 * Get a user's bookmarked firms.
 * @param {string} userId
 */
export async function findBookmarks(userId) {
  return prisma.bookmark.findMany({
    where: { userId },
    include: {
      firm: {
        select: {
          id: true, slug: true, name: true, logoUrl: true,
          profitSplit: true, challengeFee: true, avgRating: true,
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  })
}

/**
 * Add a firm to a user's bookmarks. Ignores duplicates.
 * @param {string} userId
 * @param {string} firmId
 */
export async function addBookmark(userId, firmId) {
  return prisma.bookmark.upsert({
    where: { userId_firmId: { userId, firmId } },
    update: {},
    create: { userId, firmId },
  })
}

/**
 * Remove a firm from a user's bookmarks.
 * @param {string} userId
 * @param {string} firmId
 */
export async function removeBookmark(userId, firmId) {
  return prisma.bookmark.deleteMany({ where: { userId, firmId } })
}
