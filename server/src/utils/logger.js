/**
 * Minimal structured logger.
 *
 * In production, swap this for a proper library like `pino`
 * without touching call sites.
 */
const levels = { info: 'INFO', warn: 'WARN', error: 'ERROR', debug: 'DEBUG' }

function log(level, ...args) {
  const ts = new Date().toISOString()
  // eslint-disable-next-line no-console
  console[level === 'error' ? 'error' : 'log'](`[${ts}] [${levels[level]}]`, ...args)
}

const logger = {
  info:  (...a) => log('info',  ...a),
  warn:  (...a) => log('warn',  ...a),
  error: (...a) => log('error', ...a),
  debug: (...a) => process.env.NODE_ENV !== 'production' && log('debug', ...a),
}

export default logger
