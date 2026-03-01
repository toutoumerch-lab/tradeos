import prisma from './prisma.js'
import logger from '../utils/logger.js'

/**
 * db/index.js — Database access facade.
 *
 * Exports the Prisma client directly so the rest of the codebase
 * has a single, consistent import for raw Prisma operations.
 *
 * For most use cases, prefer the model layer functions in db/models/.
 * Use this export only when you need a Prisma transaction or a query
 * not covered by the model layer.
 *
 * Usage:
 *   import { db } from '../db/index.js'
 *   await db.$transaction([...])
 */
export { default as db } from './prisma.js'

/**
 * Connect to the database and verify the connection.
 * Called once at server startup.
 */
export async function connectDB() {
  try {
    await prisma.$connect()
    logger.info('[DB] Connected to PostgreSQL via Prisma')
  } catch (err) {
    logger.error('[DB] Failed to connect to PostgreSQL:', err.message)
    process.exit(1)
  }
}

/**
 * Disconnect gracefully — call on server shutdown.
 */
export async function disconnectDB() {
  await prisma.$disconnect()
  logger.info('[DB] Disconnected from PostgreSQL')
}
