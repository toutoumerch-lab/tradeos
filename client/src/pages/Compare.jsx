/**
 * Page: Compare
 * Route: /compare
 * Layout: RootLayout (sidebar + topnav)
 *
 * Side-by-side prop firm comparison engine.
 * Users can compare up to 4 firms across key metrics.
 */
import { PageHeader } from './Dashboard'
import { Plus, X } from 'lucide-react'

const COMPARE_METRICS = [
  'Challenge Type',
  'Account Size',
  'Profit Target',
  'Max Daily Loss',
  'Max Total Loss',
  'Min Trading Days',
  'Profit Split',
  'Payout Frequency',
  'Challenge Fee',
  'Instruments',
]

// Pre-fill with 2 seeded firms + 2 empty slots
const COMPARE_SLOTS = [
  { name: 'FTMO',             split: '80%',  fee: '$155' },
  { name: 'The Funded Trader',split: '90%',  fee: '$99'  },
  null,
  null,
]

const ComparePage = () => (
  <div className="animate-fade-in">
    <PageHeader
      title="Compare Firms"
      subtitle="Side-by-side comparison of up to 4 prop firms"
    />

    {/* Compare table */}
    <div className="card mt-6 overflow-x-auto">
      <table className="w-full text-sm min-w-[640px]">
        <thead>
          <tr style={{ borderBottom: '1px solid var(--border-soft)' }}>
            {/* Label col */}
            <th className="text-left px-5 py-4 w-48">
              <span className="section-label">Metric</span>
            </th>
            {/* Firm columns */}
            {COMPARE_SLOTS.map((firm, i) => (
              <th key={i} className="px-5 py-4 text-center">
                {firm
                  ? <FirmColumnHeader name={firm.name} />
                  : <AddFirmButton />
                }
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {COMPARE_METRICS.map((metric, mi) => (
            <tr
              key={metric}
              style={{
                backgroundColor: mi % 2 === 0 ? 'transparent' : 'var(--bg-elevated)',
                borderBottom: '1px solid var(--border-soft)',
              }}
            >
              <td className="px-5 py-3.5 font-medium" style={{ color: 'var(--text-2)' }}>
                {metric}
              </td>
              {COMPARE_SLOTS.map((firm, fi) => (
                <td key={fi} className="px-5 py-3.5 text-center font-mono text-xs"
                    style={{ color: 'var(--text-3)' }}>
                  {firm ? '—' : ''}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)

function FirmColumnHeader({ name }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="w-9 h-9 rounded-xl bg-brand-500/15 flex items-center justify-center text-brand-400 font-bold text-sm">
        {name[0]}
      </div>
      <span className="font-semibold text-xs" style={{ color: 'var(--text-1)' }}>{name}</span>
      <button className="text-loss hover:bg-loss/10 p-0.5 rounded transition-colors" aria-label="Remove">
        <X className="w-3 h-3" />
      </button>
    </div>
  )
}

function AddFirmButton() {
  return (
    <button
      className="flex flex-col items-center gap-1.5 group"
      aria-label="Add firm to compare"
    >
      <div className="w-9 h-9 rounded-xl border-2 border-dashed flex items-center justify-center transition-colors duration-150 group-hover:border-brand-500/50"
           style={{ borderColor: 'var(--border-soft)' }}>
        <Plus className="w-4 h-4 group-hover:text-brand-400 transition-colors" style={{ color: 'var(--text-3)' }} />
      </div>
      <span className="text-xs group-hover:text-brand-400 transition-colors" style={{ color: 'var(--text-3)' }}>
        Add Firm
      </span>
    </button>
  )
}

export default ComparePage
