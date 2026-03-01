import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from '@components/layout'

// ── Pages inside RootLayout (sidebar + topnav) ────────────────
import DashboardPage from '@pages/Dashboard'
import MarketsPage   from '@pages/Markets'
import FirmsPage     from '@pages/Firms'
import QuizPage      from '@pages/Quiz'
import ComparePage   from '@pages/Compare'
import NotFoundPage  from '@pages/NotFound'

// ── Public pages (no layout) ──────────────────────────────────
import HomePage from '@pages/Home'

/**
 * TradeOS Application Router
 *
 * Route Tree:
 *
 *  /                → Home         (public, no layout)
 *
 *  App shell (RootLayout — sidebar + topnav):
 *  /dashboard       → Dashboard
 *  /markets         → Markets
 *  /firms           → Firms
 *  /firms/:slug     → Firm Detail  (stub)
 *  /quiz            → Firm Finder Quiz
 *  /compare         → Compare
 *  /watchlist       → Watchlist    (stub)
 *  /profile         → Profile      (stub)
 *  /settings        → Settings     (stub)
 *
 *  Auth (no layout):
 *  /auth/login      → Login        (stub)
 *  /auth/register   → Register     (stub)
 *
 *  *                → 404
 */
export const router = createBrowserRouter([
  // ── Public landing ─────────────────────────────────────────
  {
    path:    '/',
    element: <HomePage />,
  },

  // ── App shell (authenticated layout) ───────────────────────
  {
    path:    '/dashboard',
    element: <RootLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
    ],
  },
  {
    path:    '/markets',
    element: <RootLayout />,
    children: [
      { index: true, element: <MarketsPage /> },
    ],
  },
  {
    path:    '/firms',
    element: <RootLayout />,
    children: [
      { index: true,         element: <FirmsPage /> },
      { path: ':slug',       element: <StubPage title="Firm Detail" /> },
    ],
  },
  {
    path:    '/quiz',
    element: <RootLayout />,
    children: [
      { index: true, element: <QuizPage /> },
    ],
  },
  {
    path:    '/compare',
    element: <RootLayout />,
    children: [
      { index: true, element: <ComparePage /> },
    ],
  },
  // Remaining app routes (stub until pages are built)
  {
    element: <RootLayout />,
    children: [
      { path: '/watchlist',  element: <StubPage title="Watchlist" /> },
      { path: '/profile',    element: <StubPage title="Profile"   /> },
      { path: '/settings',   element: <StubPage title="Settings"  /> },
    ],
  },

  // ── Auth routes (no layout) ─────────────────────────────────
  {
    path: '/auth',
    children: [
      { path: 'login',    element: <StubPage title="Login"    bare /> },
      { path: 'register', element: <StubPage title="Register" bare /> },
    ],
  },

  // ── 404 ────────────────────────────────────────────────────
  { path: '*', element: <NotFoundPage /> },
])

// ── Placeholder — remove when real page is ready ──────────────
function StubPage({ title, bare }) {
  const content = (
    <div style={{ minHeight: bare ? '100vh' : '60vh' }}
         className="flex items-center justify-center"
         style={{ backgroundColor: bare ? 'var(--bg-app)' : undefined }}>
      <div className="text-center animate-fade-in">
        <p className="font-mono text-brand-500 text-xs mb-2">Coming Soon</p>
        <h2 className="font-display text-2xl font-bold" style={{ color: 'var(--text-1)' }}>
          {title}
        </h2>
        <p className="text-sm mt-2" style={{ color: 'var(--text-3)' }}>
          This page is under construction.
        </p>
      </div>
    </div>
  )
  return content
}
