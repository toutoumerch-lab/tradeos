// ── TradeOS API Server — Entry Point ──────────────────────────
import 'dotenv/config'
import app from './src/app.js'
import { config } from './src/config/index.js'
import { connectDB, disconnectDB } from './src/db/index.js'
import logger from './src/utils/logger.js'

const PORT = config.port

// Connect to DB first, then start listening
connectDB().then(() => {
  const server = app.listen(PORT, () => {
    logger.info(`🚀 TradeOS API running on http://localhost:${PORT}`)
    logger.info(`   Environment: ${config.env}`)
    logger.info(`   API Base:    /api/v1`)
  })

  // ── Graceful shutdown ───────────────────────────────────────
  const shutdown = async (signal) => {
    logger.info(`${signal} received — shutting down gracefully`)
    server.close(async () => {
      await disconnectDB()
      process.exit(0)
    })
  }

  process.on('SIGTERM', () => shutdown('SIGTERM'))
  process.on('SIGINT',  () => shutdown('SIGINT'))
})
