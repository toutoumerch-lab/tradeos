/**
 * theme.js — Design tokens as JS constants.
 * Use these in non-Tailwind contexts (e.g., Recharts, canvas, dynamic styles).
 */

export const COLORS = {
  brand: {
    500: '#3280f4',
    600: '#1e5fe4',
  },
  surface: {
    900: '#0a0f1e',
    800: '#0f1629',
    700: '#151d36',
    600: '#1c2544',
  },
  profit: '#22c55e',
  loss:   '#ef4444',
  text: {
    primary:   '#f1f5f9',
    secondary: '#94a3b8',
    muted:     '#475569',
  },
}

/** Chart color sequence — for Recharts, D3 etc. */
export const CHART_COLORS = [
  '#3280f4',
  '#22c55e',
  '#f59e0b',
  '#a855f7',
  '#ef4444',
  '#06b6d4',
]
