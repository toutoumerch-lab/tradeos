/**
 * Page: Dashboard
 * Route: /dashboard
 * Layout: RootLayout (sidebar + topnav)
 */
const DashboardPage = () => (
  <div className="animate-fade-in">
    <PageHeader
      title="Dashboard"
      subtitle="Your prop firm command center"
    />

    {/* Stat grid placeholder */}
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
      {DASHBOARD_STATS.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>

    {/* Content placeholder */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
      <ContentPlaceholder title="Watchlist"       className="lg:col-span-2" />
      <ContentPlaceholder title="Recent Activity" />
    </div>
  </div>
)

const DASHBOARD_STATS = [
  { label: 'Firms Tracked',   value: '—', delta: null },
  { label: 'Avg Profit Split',value: '—', delta: null },
  { label: 'Saved Firms',     value: '—', delta: null },
  { label: 'Quiz Score',      value: '—', delta: null },
]

export default DashboardPage


// ── Shared stub sub-components ────────────────────────────────
// (move to @components/ui once implemented)

export function PageHeader({ title, subtitle }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold" style={{ color: 'var(--text-1)' }}>
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm mt-1" style={{ color: 'var(--text-3)' }}>{subtitle}</p>
      )}
    </div>
  )
}

function StatCard({ label, value, delta }) {
  return (
    <div className="card p-5">
      <p className="section-label">{label}</p>
      <p className="font-display text-3xl font-bold mt-2" style={{ color: 'var(--text-1)' }}>
        {value}
      </p>
      {delta !== null && (
        <p className={`text-xs mt-1.5 font-mono ${delta >= 0 ? 'text-profit' : 'text-loss'}`}>
          {delta >= 0 ? '↑' : '↓'} {Math.abs(delta)}%
        </p>
      )}
    </div>
  )
}

function ContentPlaceholder({ title, className = '' }) {
  return (
    <div className={`card p-5 ${className}`}>
      <p className="font-semibold text-sm mb-4" style={{ color: 'var(--text-1)' }}>{title}</p>
      <div className="flex items-center justify-center h-36 rounded-lg border border-dashed"
           style={{ borderColor: 'var(--border-soft)' }}>
        <p className="text-xs" style={{ color: 'var(--text-3)' }}>Data coming soon</p>
      </div>
    </div>
  )
}
