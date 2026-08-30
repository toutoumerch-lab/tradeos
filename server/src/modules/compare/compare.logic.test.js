import { describe, it, expect } from 'vitest'
import { buildComparison, findBest, toNumber } from './compare.logic.js'

const firm = (id, overrides = {}) => ({
  id,
  slug: `firm-${id}`,
  name: `Firm ${id}`,
  logoUrl: null,
  websiteUrl: null,
  totalReviews: 0,
  profitSplit: null,
  avgRating: null,
  maxAccountSize: null,
  maxTotalLoss: null,
  maxDailyLoss: null,
  challengeFee: null,
  profitTarget: null,
  minTradingDays: null,
  challengeType: null,
  payoutFrequency: null,
  country: null,
  ...overrides,
})

const rowFor = (result, key) => result.rows.find((r) => r.key === key)

describe('toNumber', () => {
  it('passes through plain numbers', () => {
    expect(toNumber(80)).toBe(80)
  })

  it('converts a Prisma Decimal-like object via its string form', () => {
    // Prisma returns Decimal columns as objects; comparing them directly
    // would order by reference rather than value.
    const decimal = { toString: () => '80.00' }
    expect(toNumber(decimal)).toBe(80)
  })

  it('maps null and undefined to null', () => {
    expect(toNumber(null)).toBeNull()
    expect(toNumber(undefined)).toBeNull()
  })

  it('maps a non-numeric value to null rather than NaN', () => {
    expect(toNumber('not a number')).toBeNull()
  })
})

describe('findBest', () => {
  const values = [
    { firmId: 'a', value: 70 },
    { firmId: 'b', value: 90 },
    { firmId: 'c', value: 80 },
  ]

  it('picks the highest when higher is better', () => {
    expect(findBest(values, 'high')).toBe('b')
  })

  it('picks the lowest when lower is better', () => {
    expect(findBest(values, 'low')).toBe('a')
  })

  it('has no winner for an informational attribute', () => {
    expect(findBest(values, null)).toBeNull()
  })

  it('has no winner when two firms tie', () => {
    expect(
      findBest([{ firmId: 'a', value: 90 }, { firmId: 'b', value: 90 }], 'high'),
    ).toBeNull()
  })

  it('has no winner when only one firm reports the attribute', () => {
    expect(
      findBest([{ firmId: 'a', value: 90 }, { firmId: 'b', value: null }], 'high'),
    ).toBeNull()
  })

  it('ignores firms missing the attribute when others have it', () => {
    const mixed = [
      { firmId: 'a', value: null },
      { firmId: 'b', value: 50 },
      { firmId: 'c', value: 75 },
    ]
    expect(findBest(mixed, 'high')).toBe('c')
  })
})

describe('buildComparison', () => {
  it('preserves the caller-supplied firm ordering', () => {
    const result = buildComparison([firm('b'), firm('a')])
    expect(result.firms.map((f) => f.id)).toEqual(['b', 'a'])
  })

  it('emits one row per comparable attribute', () => {
    const result = buildComparison([firm('a'), firm('b')])
    expect(result.rows).toHaveLength(11)
    expect(rowFor(result, 'profitSplit').label).toBe('Profit split (%)')
  })

  it('awards a higher profit split to the more generous firm', () => {
    const result = buildComparison([
      firm('a', { profitSplit: 80 }),
      firm('b', { profitSplit: 90 }),
    ])
    expect(rowFor(result, 'profitSplit').bestFirmId).toBe('b')
  })

  it('awards a lower challenge fee to the cheaper firm', () => {
    const result = buildComparison([
      firm('a', { challengeFee: 500 }),
      firm('b', { challengeFee: 300 }),
    ])
    expect(rowFor(result, 'challengeFee').bestFirmId).toBe('b')
  })

  it('treats a lower profit target as better', () => {
    // An 8% target is easier to hit than 10%, so the smaller number wins.
    const result = buildComparison([
      firm('a', { profitTarget: 10 }),
      firm('b', { profitTarget: 8 }),
    ])
    expect(rowFor(result, 'profitTarget').bestFirmId).toBe('b')
  })

  it('never names a winner for an informational row', () => {
    const result = buildComparison([
      firm('a', { country: 'US' }),
      firm('b', { country: 'UK' }),
    ])
    const row = rowFor(result, 'country')
    expect(row.bestFirmId).toBeNull()
    expect(row.values.map((v) => v.value)).toEqual(['US', 'UK'])
  })

  it('compares Decimal-like values by magnitude, not reference', () => {
    const result = buildComparison([
      firm('a', { profitSplit: { toString: () => '75.00' } }),
      firm('b', { profitSplit: { toString: () => '90.00' } }),
    ])
    expect(rowFor(result, 'profitSplit').bestFirmId).toBe('b')
    expect(rowFor(result, 'profitSplit').values[1].value).toBe(90)
  })

  it('exposes only public firm fields in the header', () => {
    const result = buildComparison([firm('a', { profitSplit: 80 })])
    expect(Object.keys(result.firms[0]).sort()).toEqual(
      ['id', 'logoUrl', 'name', 'slug', 'totalReviews', 'websiteUrl'],
    )
  })
})
