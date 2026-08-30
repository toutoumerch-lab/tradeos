/**
 * Pure comparison logic — no Prisma, no Express.
 *
 * Kept separate from compare.service.js so the rules that decide which firm
 * "wins" an attribute can be tested directly, without a database.
 */

/**
 * Attributes shown as comparison rows, and which direction is better.
 *
 * `better: 'high'` — the largest value wins (profit split, rating)
 * `better: 'low'`  — the smallest wins (fee, profit target, trading days)
 * `better: null`   — informational, no winner
 */
export const ATTRIBUTES = [
  { key: 'profitSplit',    label: 'Profit split (%)',      better: 'high' },
  { key: 'avgRating',      label: 'Average rating',        better: 'high' },
  { key: 'maxAccountSize', label: 'Max account size ($)',  better: 'high' },
  { key: 'maxTotalLoss',   label: 'Max total loss (%)',    better: 'high' },
  { key: 'maxDailyLoss',   label: 'Max daily loss (%)',    better: 'high' },
  { key: 'challengeFee',   label: 'Challenge fee ($)',     better: 'low'  },
  { key: 'profitTarget',   label: 'Profit target (%)',     better: 'low'  },
  { key: 'minTradingDays', label: 'Min trading days',      better: 'low'  },
  { key: 'challengeType',   label: 'Challenge type',       better: null   },
  { key: 'payoutFrequency', label: 'Payout frequency',     better: null   },
  { key: 'country',         label: 'Country',              better: null   },
]

/**
 * Prisma returns Decimal columns as objects, so a raw comparison would order
 * them by reference rather than value. Normalise to numbers for JSON and maths.
 */
export function toNumber(value) {
  if (value === null || value === undefined) return null
  const n = Number(value)
  return Number.isFinite(n) ? n : null
}

/**
 * Identify the winning firm for one comparable attribute.
 *
 * Returns null when fewer than two firms report the attribute, or when several
 * tie — a tie has no winner, rather than arbitrarily crowning whichever row was
 * fetched first.
 */
export function findBest(values, direction) {
  if (!direction) return null

  const numeric = values.filter((v) => v.value !== null)
  if (numeric.length < 2) return null

  const best = direction === 'high'
    ? Math.max(...numeric.map((v) => v.value))
    : Math.min(...numeric.map((v) => v.value))

  const winners = numeric.filter((v) => v.value === best)
  return winners.length === 1 ? winners[0].firmId : null
}

/**
 * Build the comparison table from already-fetched firms.
 *
 * Emits one row per attribute rather than one object per firm, because the UI
 * renders a table — this keeps row ordering and the "best value" decision on
 * the server instead of duplicating the rules in every client.
 *
 * @param {object[]} orderedFirms firms in the order the caller requested
 */
export function buildComparison(orderedFirms) {
  const rows = ATTRIBUTES.map(({ key, label, better }) => {
    const values = orderedFirms.map((firm) => ({
      firmId: firm.id,
      value: better ? toNumber(firm[key]) : (firm[key] ?? null),
    }))

    return { key, label, values, bestFirmId: findBest(values, better) }
  })

  return {
    firms: orderedFirms.map((f) => ({
      id: f.id,
      slug: f.slug,
      name: f.name,
      logoUrl: f.logoUrl,
      websiteUrl: f.websiteUrl,
      totalReviews: f.totalReviews,
    })),
    rows,
  }
}
