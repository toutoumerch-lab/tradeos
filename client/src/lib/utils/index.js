/**
 * Utility helpers — pure functions, no side effects.
 */

/**
 * Conditionally join class names.
 * Thin wrapper over the `clsx` package for convenience.
 */
export { clsx as cn } from 'clsx'

/**
 * Format a number as currency (USD by default).
 * @param {number} value
 * @param {string} currency
 */
export function formatCurrency(value, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

/**
 * Format a percentage value.
 * @param {number} value  e.g. 0.08 → "8.0%"
 * @param {number} decimals
 */
export function formatPercent(value, decimals = 1) {
  return `${(value * 100).toFixed(decimals)}%`
}

/**
 * Clamp a number between min and max.
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

/**
 * Slugify a string.
 * @param {string} str
 */
export function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Truncate a string at word boundary.
 */
export function truncate(str, maxLength = 100) {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength).trimEnd() + '…'
}
