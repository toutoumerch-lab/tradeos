/**
 * Page: Quiz
 * Route: /quiz
 * Layout: RootLayout (sidebar + topnav)
 *
 * Interactive quiz to help traders find the right prop firm.
 * Will ask about trading style, risk tolerance, capital needs, etc.
 */
import { PageHeader } from './Dashboard'
import { GraduationCap } from 'lucide-react'

const QuizPage = () => (
  <div className="animate-fade-in">
    <PageHeader
      title="Firm Finder Quiz"
      subtitle="Answer a few questions to find your perfect prop firm"
    />

    {/* Quiz hero */}
    <div className="card mt-6 p-8 text-center max-w-xl mx-auto">
      <div className="w-14 h-14 rounded-2xl bg-brand-500/15 border border-brand-500/25 flex items-center justify-center mx-auto mb-5">
        <GraduationCap className="w-7 h-7 text-brand-400" />
      </div>

      <h3 className="font-display text-xl font-bold" style={{ color: 'var(--text-1)' }}>
        Find Your Ideal Prop Firm
      </h3>
      <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--text-2)' }}>
        Takes&nbsp;<strong>2 minutes</strong>. We'll match you to the best firm based on your
        trading style, risk profile, and account size preference.
      </p>

      {/* Progress bar placeholder */}
      <div className="mt-6 mb-2 flex items-center justify-between text-xs"
           style={{ color: 'var(--text-3)' }}>
        <span>Question 1 of 7</span>
        <span>0%</span>
      </div>
      <div className="w-full h-1.5 rounded-full" style={{ backgroundColor: 'var(--bg-hover)' }}>
        <div className="h-full w-0 rounded-full bg-brand-500 transition-all duration-500" />
      </div>

      {/* First question placeholder */}
      <div className="mt-8 text-left">
        <p className="font-semibold text-base" style={{ color: 'var(--text-1)' }}>
          What's your primary trading instrument?
        </p>
        <div className="grid grid-cols-2 gap-3 mt-4">
          {['Forex', 'Indices', 'Crypto', 'Commodities'].map((opt) => (
            <QuizOption key={opt} label={opt} />
          ))}
        </div>
      </div>

      <button className="btn-primary w-full mt-8">
        Start Quiz →
      </button>
    </div>
  </div>
)

function QuizOption({ label }) {
  return (
    <button
      className="px-4 py-3 rounded-xl text-sm font-medium border transition-all duration-150 text-left"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        borderColor:     'var(--border-soft)',
        color:           'var(--text-2)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(50,128,244,0.5)'
        e.currentTarget.style.color = 'var(--text-1)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border-soft)'
        e.currentTarget.style.color = 'var(--text-2)'
      }}
    >
      {label}
    </button>
  )
}

export default QuizPage
