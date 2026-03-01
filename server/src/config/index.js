/**
 * App configuration — single source of truth.
 * All env vars are accessed through this module only.
 */
export const config = {
  env:        process.env.NODE_ENV   || 'development',
  port:       parseInt(process.env.PORT, 10) || 5000,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',

  db: {
    url:            process.env.DATABASE_URL,
    maxConnections: parseInt(process.env.DB_MAX_CONNECTIONS, 10) || 10,
    idleTimeout:    parseInt(process.env.DB_IDLE_TIMEOUT,    10) || 30_000,
    connectTimeout: parseInt(process.env.DB_CONNECT_TIMEOUT, 10) || 2_000,
  },

  jwt: {
    secret:    process.env.JWT_SECRET    || 'change-me-in-production',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },

  rateLimit: {
    windowMs: 15 * 60 * 1000,  // 15 minutes
    max: 100,                    // requests per window
  },
}

// Validate critical config at startup
if (!process.env.DATABASE_URL) {
  console.warn('[Config] ⚠️  DATABASE_URL not set — database will not connect')
}
if (config.env === 'production' && config.jwt.secret === 'change-me-in-production') {
  throw new Error('[Config] JWT_SECRET must be set in production')
}
