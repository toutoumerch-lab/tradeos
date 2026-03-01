import { useState } from 'react'
import {
  Bookmark,
  BookmarkCheck,
  Star,
  Globe,
  ArrowRight,
  Zap,
  Shield,
  TrendingUp,
} from 'lucide-react'
import { clsx } from 'clsx'

// ── Challenge type display map ────────────────────────────────
const CHALLENGE_LABELS = {
  ONE_STEP:        { label: '1-Step',   color: 'text-profit bg-profit/10 border-profit/20' },
  TWO_STEP:        { label: '2-Step',   color: 'text-brand-400 bg-brand-500/10 border-brand-500/20' },
  THREE_STEP:      { label: '3-Step',   color: 'text-amber-400 bg-amber-400/10 border-amber-400/20' },
  INSTANT_FUNDING: { label: 'Instant',  color: 'text-violet-400 bg-violet-400/10 border-violet-400/20' },
}

const PAYOUT_LABELS = {
  WEEKLY:    'Weekly',
  BIWEEKLY:  'Bi-weekly',
  MONTHLY:   'Monthly',
  ON_DEMAND: 'On Demand',
}

// ── Match score arc ───────────────────────────────────────────
function MatchScoreRing({ score }) {
  const r   = 18
  const circ = 2 * Math.PI * r
  const pct  = Math.min(Math.max(score, 0), 100)
  const dash = (pct / 100) * circ

  const color = pct >= 85 ? '#22c55e' : pct >= 65 ? '#3280f4' : '#f59e0b'

  return (
    <div className="relative flex items-center justify-center w-14 h-14">
      <svg width="56" height="56" className="-rotate-90">
        {/* Track */}
        <circle
          cx="28" cy="28" r={r}
          fill="none" stroke="currentColor" strokeWidth="3.5"
          className="text-[var(--bg-hover)]"
        />
        {/* Progress */}
        <circle
          cx="28" cy="28" r={r}
          fill="none" stroke={color} strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          style={{ transition: 'stroke-dasharray 0.6s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono font-bold text-xs leading-none" style={{ color }}>
          {score}
        </span>
        <span className="text-[9px] font-medium" style={{ color: 'var(--text-3)' }}>%</span>
      </div>
    </div>
  )
}

// ── Star rating ───────────────────────────────────────────────
function StarRating({ rating, count }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star
            key={s}
            className={clsx('w-3 h-3', s <= Math.round(rating) ? 'text-amber-400 fill-amber-400' : '')}
            style={s > Math.round(rating) ? { color: 'var(--border)' } : {}}
          />
        ))}
      </div>
      <span className="font-mono text-xs font-semibold" style={{ color: 'var(--text-2)' }}>
        {rating.toFixed(1)}
      </span>
      <span className="text-xs" style={{ color: 'var(--text-3)' }}>
        ({count.toLocaleString()})
      </span>
    </div>
  )
}

// ── Metric pill ───────────────────────────────────────────────
function MetricPill({ icon: Icon, label, value, highlight }) {
  return (
    <div
      className="flex flex-col gap-0.5 px-3 py-2.5 rounded-xl"
      style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-soft)' }}
    >
      <div className="flex items-center gap-1.5">
        <Icon className="w-3 h-3 flex-shrink-0" style={{ color: 'var(--text-3)' }} />
        <span className="section-label text-[10px]">{label}</span>
      </div>
      <span
        className={clsx('font-mono font-bold text-sm', highlight && 'text-profit')}
        style={!highlight ? { color: 'var(--text-1)' } : {}}
      >
        {value}
      </span>
    </div>
  )
}

// ── Main FirmCard component ───────────────────────────────────
export default function FirmCard({ firm, onSave, onCompare }) {
  const [saved, setSaved] = useState(firm.isSaved ?? false)

  const challenge = CHALLENGE_LABELS[firm.challengeType] ?? {
    label: firm.challengeType, color: 'text-text-secondary bg-surface-700 border-surface-600',
  }

  const handleSave = (e) => {
    e.preventDefault()
    setSaved((s) => !s)
    onSave?.(firm, !saved)
  }

  return (
    <article
      className="card-hover flex flex-col h-full group"
      style={{ padding: 0, overflow: 'hidden' }}
    >
      {/* ── Header ────────────────────────────────────────────── */}
      <div className="flex items-start justify-between p-5 pb-0">
        {/* Avatar + name */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Logo placeholder (replace with <img> when logo URLs are available) */}
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center font-display font-bold text-lg flex-shrink-0"
            style={{ backgroundColor: 'var(--bg-hover)', color: 'var(--text-1)' }}
          >
            {firm.name[0]}
          </div>

          <div className="min-w-0">
            <h3
              className="font-display font-bold text-base leading-tight truncate"
              style={{ color: 'var(--text-1)' }}
            >
              {firm.name}
            </h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Globe className="w-3 h-3 flex-shrink-0" style={{ color: 'var(--text-3)' }} />
              <span className="text-xs truncate" style={{ color: 'var(--text-3)' }}>
                {firm.country}
              </span>
            </div>
          </div>
        </div>

        {/* Match score ring */}
        <div className="flex-shrink-0 ml-3">
          <MatchScoreRing score={firm.matchScore} />
          <p className="text-center text-[9px] font-semibold mt-0.5" style={{ color: 'var(--text-3)' }}>
            MATCH
          </p>
        </div>
      </div>

      {/* ── Challenge type + rating ───────────────────────────── */}
      <div className="flex items-center justify-between px-5 mt-3">
        <span
          className={clsx(
            'text-xs font-semibold px-2.5 py-1 rounded-full border',
            challenge.color,
          )}
        >
          {challenge.label}
        </span>
        <StarRating rating={firm.avgRating} count={firm.totalReviews} />
      </div>

      {/* ── Metric grid ──────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-2 px-5 mt-4">
        <MetricPill
          icon={TrendingUp}
          label="Profit Split"
          value={`${firm.profitSplit}%`}
          highlight
        />
        <MetricPill
          icon={Shield}
          label="Max Drawdown"
          value={firm.maxTotalLoss != null ? `${firm.maxTotalLoss}%` : '—'}
        />
        <MetricPill
          icon={Zap}
          label="Min Fee"
          value={firm.challengeFee != null ? `$${firm.challengeFee}` : '—'}
        />
      </div>

      {/* ── Tags ─────────────────────────────────────────────── */}
      <div className="flex flex-wrap gap-1.5 px-5 mt-3">
        {firm.tags?.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="text-[10px] font-medium px-2 py-0.5 rounded-md"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-3)',
              border: '1px solid var(--border-soft)',
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* ── Account size bar ─────────────────────────────────── */}
      <div className="px-5 mt-4">
        <div className="flex justify-between text-[10px] mb-1.5" style={{ color: 'var(--text-3)' }}>
          <span>Account size</span>
          <span className="font-mono">
            ${(firm.minAccountSize / 1000).toFixed(0)}K – ${(firm.maxAccountSize / 1000).toFixed(0)}K
          </span>
        </div>
        <div className="w-full h-1 rounded-full" style={{ backgroundColor: 'var(--bg-hover)' }}>
          <div
            className="h-full rounded-full bg-brand-500"
            style={{
              width: `${Math.min((firm.maxAccountSize / 400_000) * 100, 100)}%`,
              transition: 'width 0.4s ease',
            }}
          />
        </div>
      </div>

      {/* ── Payout frequency ─────────────────────────────────── */}
      <p className="px-5 mt-3 text-xs" style={{ color: 'var(--text-3)' }}>
        Payout:{' '}
        <span className="font-medium" style={{ color: 'var(--text-2)' }}>
          {PAYOUT_LABELS[firm.payoutFrequency] ?? firm.payoutFrequency}
        </span>
      </p>

      {/* ── Action row ───────────────────────────────────────── */}
      <div
        className="flex items-center gap-2 p-4 mt-auto pt-4 border-t"
        style={{ borderColor: 'var(--border-soft)' }}
      >
        {/* Save button */}
        <button
          onClick={handleSave}
          aria-label={saved ? 'Remove from watchlist' : 'Save to watchlist'}
          className={clsx(
            'btn-icon w-9 h-9 rounded-lg border transition-all duration-150',
            saved
              ? 'bg-brand-500/15 border-brand-500/40 text-brand-400'
              : 'border-[var(--border-soft)]',
          )}
        >
          {saved
            ? <BookmarkCheck className="w-4 h-4" />
            : <Bookmark       className="w-4 h-4" />
          }
        </button>

        {/* Compare checkbox-like button */}
        <button
          onClick={() => onCompare?.(firm)}
          className="btn-ghost text-xs px-3 py-2"
        >
          + Compare
        </button>

        {/* View details */}
        <a
          href={`/firms/${firm.slug}`}
          className="btn-primary text-xs px-4 py-2 ml-auto flex items-center gap-1.5"
        >
          View
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  )
}
