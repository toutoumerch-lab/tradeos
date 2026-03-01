/**
 * Page: Markets
 * Route: /markets
 * Layout: RootLayout (sidebar + topnav)
 *
 * Will display live market overview, indices, asset classes,
 * and their relevance to prop firm instruments.
 */
import { PageHeader } from './Dashboard'

const MarketsPage = () => (
  <div className="animate-fade-in">
    <PageHeader
      title="Markets"
      subtitle="Live market overview and instrument coverage"
    />

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-6">
      <MarketCard symbol="EURUSD" label="Euro / US Dollar"    category="Forex" />
      <MarketCard symbol="NAS100" label="Nasdaq 100"          category="Indices" />
      <MarketCard symbol="XAUUSD" label="Gold / US Dollar"    category="Commodities" />
      <MarketCard symbol="GBPUSD" label="Pound / US Dollar"   category="Forex" />
      <MarketCard symbol="US30"   label="Dow Jones Industrial" category="Indices" />
      <MarketCard symbol="BTCUSD" label="Bitcoin / US Dollar"  category="Crypto" />
    </div>
  </div>
)

function MarketCard({ symbol, label, category }) {
  return (
    <div className="card-hover p-5 cursor-pointer">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono font-bold text-lg" style={{ color: 'var(--text-1)' }}>
            {symbol}
          </p>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-3)' }}>{label}</p>
        </div>
        <span className="section-label border border-dashed rounded-md px-2 py-0.5"
              style={{ borderColor: 'var(--border-soft)' }}>
          {category}
        </span>
      </div>

      {/* Price placeholder */}
      <div className="mt-4 flex items-end justify-between">
        <p className="font-mono text-2xl font-bold" style={{ color: 'var(--text-1)' }}>—</p>
        <p className="text-xs font-mono" style={{ color: 'var(--text-3)' }}>Live price coming soon</p>
      </div>
    </div>
  )
}

export default MarketsPage
