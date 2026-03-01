/**
 * Page: Home
 * Route: / (public landing, outside RootLayout — no sidebar)
 */
const HomePage = () => (
  <div className="min-h-screen flex items-center justify-center px-6"
       style={{ backgroundColor: 'var(--bg-app)' }}>
    <div className="text-center animate-fade-in max-w-lg">
      {/* Wordmark */}
      <div className="inline-flex items-center gap-2 mb-8">
        <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center shadow-glow">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
          </svg>
        </div>
        <span className="font-display text-2xl font-bold" style={{ color: 'var(--text-1)' }}>
          Trade<span className="text-brand-500">OS</span>
        </span>
      </div>

      <h1 className="font-display text-4xl md:text-5xl font-extrabold leading-tight mb-4"
          style={{ color: 'var(--text-1)' }}>
        The Prop Firm<br />
        <span className="text-brand-500">Operating System</span>
      </h1>

      <p className="text-lg" style={{ color: 'var(--text-2)' }}>
        Discover, compare and evaluate prop trading firms — all in one place.
      </p>

      <div className="flex items-center justify-center gap-3 mt-8">
        <a href="/dashboard" className="btn-primary">
          Get Started
        </a>
        <a href="/firms" className="btn-ghost">
          Browse Firms
        </a>
      </div>
    </div>
  </div>
)

export default HomePage
