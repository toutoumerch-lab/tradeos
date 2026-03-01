import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { config } from './config/index.js'
import v1Router from './api/v1/index.js'
import { errorMiddleware } from './middleware/error.middleware.js'
import { rateLimitMiddleware } from './middleware/rateLimit.middleware.js'

const app = express()

// ── Security headers ──────────────────────────────────────────
app.use(helmet())

// ── CORS ──────────────────────────────────────────────────────
app.use(cors({
  origin: config.corsOrigin,
  credentials: true,
}))

// ── Global rate limiter ───────────────────────────────────────
app.use(rateLimitMiddleware)

// ── Body parsing ──────────────────────────────────────────────
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true }))

// ── HTTP request logging ──────────────────────────────────────
if (config.env !== 'test') {
  app.use(morgan('dev'))
}

// ── Health check ──────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'tradeos-api', timestamp: new Date().toISOString() })
})

// ── API routes ────────────────────────────────────────────────
app.use('/api/v1', v1Router)

// ── 404 handler ───────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' })
})

// ── Global error handler ──────────────────────────────────────
app.use(errorMiddleware)

export default app
