import { useState, useMemo } from 'react'
import { Search, SlidersHorizontal, X, BarChart2 } from 'lucide-react'
import { clsx } from 'clsx'
import FirmCard from '@features/firms/FirmCard'
import { MOCK_FIRMS, CHALLENGE_TYPES, SORT_OPTIONS } from '@features/firms/mockData'

// ── Firms Listing Page ────────────────────────────────────────
export default function FirmsPage() {
  // Filter state
  const [query,         setQuery]         = useState('')
  const [challengeType, setChallengeType] = useState('ALL')
  const [sortBy,        setSortBy]        = useState('matchScore')
  const [compareList,   setCompareList]   = useState([])
  const [filtersOpen,   setFiltersOpen]   = useState(false)

  // ── Filter + sort logic ───────────────────────────────────
  const filtered = useMemo(() => {
    let list = [...MOCK_FIRMS]

    // Text search
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (f) =>
          f.name.toLowerCase().includes(q)        ||
          f.country.toLowerCase().includes(q)     ||
          f.tags?.some((t) => t.toLowerCase().includes(q)),
      )
    }

    // Challenge type
    if (challengeType !== 'ALL') {
      list = list.filter((f) => f.challengeType === challengeType)
    }

    // Sort
    list.sort((a, b) => {
      if (sortBy === 'challengeFee') return (a[sortBy] ?? 999999) - (b[sortBy] ?? 999999)
      return (b[sortBy] ?? 0) - (a[sortBy] ?? 0)
    })

    return list
  }, [query, challengeType, sortBy])

  // ── Compare basket ────────────────────────────────────────
  const handleCompare = (firm) => {
    setCompareList((prev) => {
      if (prev.find((f) => f.id === firm.id)) return prev.filter((f) => f.id !== firm.id)
      if (prev.length >= 4) return prev          // max 4
      return [...prev, firm]
    })
  }
  const inCompare = (firm) => compareList.some((f) => f.id === firm.id)

  const clearFilters = () => {
    setQuery('')
    setChallengeType('ALL')
    setSortBy('matchScore')
  }
  const hasFilters = query || challengeType !== 'ALL' || sortBy !== 'matchScore'

  return (
    <div className="animate-fade-in">

      {/* ── Page header ──────────────────────────────────────── */}
      <div className="flex items-start justify-between gap-4 flex-wrap mb-6">
        <div>
          <h2 className="font-display text-2xl font-bold" style={{ color: 'var(--text-1)' }}>
            Discover Firms
          </h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-3)' }}>
            {filtered.length} firms · sorted by{' '}
            <span style={{ color: 'var(--text-2)' }}>
              {SORT_OPTIONS.find((s) => s.value === sortBy)?.label}
            </span>
          </p>
        </div>
      </div>

      {/* ── Search + filter bar ───────────────────────────────── */}
      <div
        className="card p-3 flex flex-col sm:flex-row gap-3 mb-6"
        style={{ padding: '12px' }}
      >
        {/* Search input */}
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
            style={{ color: 'var(--text-3)' }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, country, or instrument…"
            className="nav-input w-full pl-9"
            aria-label="Search firms"
          />
        </div>

        {/* Challenge type filter */}
        <div className="flex items-center gap-2 flex-wrap">
          {CHALLENGE_TYPES.map((ct) => (
            <button
              key={ct.value}
              onClick={() => setChallengeType(ct.value)}
              className={clsx(
                'text-xs font-medium px-3 py-2 rounded-lg border transition-all duration-150',
                challengeType === ct.value
                  ? 'bg-brand-500/15 border-brand-500/40 text-brand-400'
                  : 'border-[var(--border-soft)] text-[var(--text-2)] hover:border-brand-500/30',
              )}
            >
              {ct.label}
            </button>
          ))}
        </div>

        {/* Sort dropdown */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="nav-input text-xs pr-8 cursor-pointer"
          aria-label="Sort firms by"
          style={{ backgroundImage: 'none' }}
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>

        {/* Clear filters */}
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="btn-icon flex-shrink-0"
            aria-label="Clear filters"
            title="Clear filters"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* ── Results grid ─────────────────────────────────────── */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
          {filtered.map((firm) => (
            <FirmCard
              key={firm.id}
              firm={{ ...firm, inCompare: inCompare(firm) }}
              onSave={(f, saved) => console.info('save', f.slug, saved)}
              onCompare={handleCompare}
            />
          ))}
        </div>
      ) : (
        <EmptyState onClear={clearFilters} />
      )}

      {/* ── Compare tray ─────────────────────────────────────── */}
      {compareList.length > 0 && (
        <CompareTray firms={compareList} onRemove={handleCompare} />
      )}
    </div>
  )
}

// ── Empty state ───────────────────────────────────────────────
function EmptyState({ onClear }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
        style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-soft)' }}
      >
        <Search className="w-7 h-7" style={{ color: 'var(--text-3)' }} />
      </div>
      <h3 className="font-display font-bold text-lg" style={{ color: 'var(--text-1)' }}>
        No firms found
      </h3>
      <p className="text-sm mt-2 max-w-xs" style={{ color: 'var(--text-3)' }}>
        Try adjusting your search or filters.
      </p>
      <button onClick={onClear} className="btn-primary mt-6 text-sm px-5 py-2.5">
        Clear Filters
      </button>
    </div>
  )
}

// ── Compare tray (sticky bottom) ─────────────────────────────
function CompareTray({ firms, onRemove }) {
  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-in"
      style={{ filter: 'drop-shadow(0 8px 32px rgba(0,0,0,0.5))' }}
    >
      <div
        className="flex items-center gap-3 px-5 py-3.5 rounded-2xl border backdrop-blur-md"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg-elevated) 90%, transparent)',
          borderColor:     'var(--border)',
        }}
      >
        <BarChart2 className="w-4 h-4 text-brand-400 flex-shrink-0" />
        <span className="text-sm font-semibold" style={{ color: 'var(--text-1)' }}>
          Comparing {firms.length}/4
        </span>

        {/* Firm pills */}
        <div className="flex items-center gap-2 mx-2">
          {firms.map((f) => (
            <div
              key={f.id}
              className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg cursor-pointer group"
              style={{ backgroundColor: 'var(--bg-hover)', color: 'var(--text-1)' }}
              onClick={() => onRemove(f)}
              title={`Remove ${f.name}`}
            >
              {f.name}
              <X className="w-3 h-3 opacity-50 group-hover:opacity-100" />
            </div>
          ))}
          {/* Empty slots */}
          {Array.from({ length: 4 - firms.length }).map((_, i) => (
            <div
              key={i}
              className="w-20 h-7 rounded-lg border border-dashed"
              style={{ borderColor: 'var(--border-soft)' }}
            />
          ))}
        </div>

        <a
          href="/compare"
          className="btn-primary text-xs px-4 py-2 flex-shrink-0"
        >
          Compare →
        </a>
      </div>
    </div>
  )
}
