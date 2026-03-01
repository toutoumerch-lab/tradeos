import pg from 'pg'
import { config } from '../config/index.js'
import logger from '../utils/logger.js'

const { Pool } = pg

/**
 * PostgreSQL connection pool.
 *
 * One shared pool for the entire process — do NOT create
 * additional pools in services/routes.
 *
 * Usage:
 *   import pool from '../db/pool.js'
 *   const { rows } = await pool.query('SELECT * FROM firms WHERE id = $1', [id])
 */
const pool = new Pool({
  connectionString: config.db.url,
  max:              config.db.maxConnections,
  idleTimeoutMillis:    config.db.idleTimeout,
  connectionTimeoutMillis: config.db.connectTimeout,
  ssl: config.env === 'production' ? { rejectUnauthorized: false } : false,
})

pool.on('connect', () => {
  logger.info('[DB] New client connected to PostgreSQL')
})

pool.on('error', (err) => {
  logger.error('[DB] Unexpected pool error:', err.message)
  process.exit(1)
})

export default pool
