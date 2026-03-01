/**
 * App-wide constants.
 * Keep everything magic-string-free and centralized.
 */

// ── API ───────────────────────────────────────────────────────
export const API_BASE = import.meta.env.VITE_API_URL || '/api/v1'

// ── Auth ──────────────────────────────────────────────────────
export const TOKEN_KEY     = 'tradeos:token'
export const USER_KEY      = 'tradeos:user'

// ── Pagination ────────────────────────────────────────────────
export const DEFAULT_PAGE_SIZE = 20

// ── Firm challenge types ──────────────────────────────────────
export const CHALLENGE_TYPES = {
  ONE_STEP:   'one_step',
  TWO_STEP:   'two_step',
  THREE_STEP: 'three_step',
  INSTANT:    'instant',
}

// ── Firm sort options ─────────────────────────────────────────
export const SORT_OPTIONS = [
  { label: 'Best Rated',     value: 'rating_desc'     },
  { label: 'Lowest Fee',     value: 'fee_asc'          },
  { label: 'Highest Payout', value: 'payout_desc'      },
  { label: 'Newest',         value: 'created_at_desc'  },
]

// ── Route paths ───────────────────────────────────────────────
export const ROUTES = {
  HOME:       '/',
  FIRMS:      '/firms',
  FIRM:       (slug) => `/firms/${slug}`,
  COMPARE:    '/compare',
  LOGIN:      '/auth/login',
  REGISTER:   '/auth/register',
  DASHBOARD:  '/dashboard',
  PROFILE:    '/profile',
}
