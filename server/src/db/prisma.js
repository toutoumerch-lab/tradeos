import { PrismaClient } from '@prisma/client'

/**
 * Prisma Client singleton.
 *
 * In development, `node --watch` can reload the module, which would
 * create a new PrismaClient instance on every restart and exhaust the
 * connection pool. We cache the instance on the global object to avoid this.
 *
 * In production a single module-level instance is fine.
 *
 * Usage anywhere in the codebase:
 *   import prisma from '../db/prisma.js'
 *   const firms = await prisma.propFirm.findMany()
 */

const globalForPrisma = globalThis

const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === 'development'
        ? ['query', 'warn', 'error']
        : ['warn', 'error'],
  })

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}

export default prisma
