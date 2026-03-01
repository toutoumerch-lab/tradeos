import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  TrendingUp,
  Building2,
  GraduationCap,
  BarChart2,
  Bookmark,
  Settings,
  LogOut,
  ChevronLeft,
  Zap,
} from 'lucide-react'
import { clsx } from 'clsx'
import useAuthStore from '@store/authStore'

// ── Navigation tree ───────────────────────────────────────────
const PRIMARY_NAV = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/dashboard' },
  { label: 'Markets',   icon: TrendingUp,      to: '/markets'   },
  { label: 'Firms',     icon: Building2,       to: '/firms'     },
  { label: 'Quiz',      icon: GraduationCap,   to: '/quiz'      },
  { label: 'Compare',   icon: BarChart2,        to: '/compare'   },
]

const SECONDARY_NAV = [
  { label: 'Watchlist', icon: Bookmark,  to: '/watchlist' },
  { label: 'Settings',  icon: Settings,  to: '/settings'  },
]

// ── Sidebar component ─────────────────────────────────────────
export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  const { user, logout } = useAuthStore()

  // Close mobile overlay on route change
  const location = useLocation()
  const prevPath = useRef(location.pathname)
  useEffect(() => {
    if (location.pathname !== prevPath.current) {
      prevPath.current = location.pathname
      onMobileClose?.()
    }
  }, [location.pathname, onMobileClose])

  return (
    <>
      {/* Mobile overlay backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={clsx(
          'fixed top-0 left-0 z-40 h-full flex flex-col',
          'border-r transition-all duration-300 ease-in-out',
          'lg:relative lg:translate-x-0 shrink-0',
          collapsed ? 'w-[68px]' : 'w-64',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
        style={{
          backgroundColor: 'var(--sidebar-bg)',
          borderColor:     'var(--border-soft)',
        }}
      >
        {/* ── Logo ─────────────────────────────────────────── */}
        <div
          className={clsx(
            'flex items-center h-16 px-4 border-b shrink-0',
            collapsed ? 'justify-center' : 'justify-between',
          )}
          style={{ borderColor: 'var(--border-soft)' }}
        >
          <div className={clsx('flex items-center gap-2.5', collapsed && 'justify-center')}>
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shadow-glow">
              <Zap className="w-4 h-4 text-white fill-white" />
            </div>
            {!collapsed && (
              <span className="font-display font-bold text-lg" style={{ color: 'var(--text-1)' }}>
                Trade<span className="text-brand-500">OS</span>
              </span>
            )}
          </div>

          {!collapsed && (
            <button onClick={onToggle} className="btn-icon hidden lg:flex" aria-label="Collapse sidebar">
              <ChevronLeft className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* ── Primary nav ──────────────────────────────────── */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-0.5">
          {collapsed && (
            <button onClick={onToggle} className="btn-icon w-full mb-2 justify-center" aria-label="Expand sidebar">
              <ChevronLeft className="w-4 h-4 rotate-180" />
            </button>
          )}

          <NavSection label={collapsed ? '' : 'Navigation'} collapsed={collapsed}>
            {PRIMARY_NAV.map((item) => (
              <SidebarNavItem key={item.to} {...item} collapsed={collapsed} />
            ))}
          </NavSection>

          <div className="divider my-3" />

          <NavSection label={collapsed ? '' : 'Account'} collapsed={collapsed}>
            {SECONDARY_NAV.map((item) => (
              <SidebarNavItem key={item.to} {...item} collapsed={collapsed} />
            ))}
          </NavSection>
        </nav>

        {/* ── User footer ──────────────────────────────────── */}
        <div className="shrink-0 px-2 py-3 border-t" style={{ borderColor: 'var(--border-soft)' }}>
          <div className={clsx(
            'flex items-center gap-3 px-2 py-2.5 rounded-xl transition-all duration-150',
            !collapsed && 'hover:bg-[var(--bg-hover)] cursor-default',
          )}>
            <div className="w-8 h-8 rounded-lg bg-brand-500/20 border border-brand-500/30 flex items-center justify-center text-brand-400 text-sm font-bold shrink-0">
              {user?.username?.[0]?.toUpperCase() ?? 'U'}
            </div>
            {!collapsed && (
              <>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-1)' }}>
                    {user?.fullName ?? user?.username ?? 'Trader'}
                  </p>
                  <p className="text-xs truncate" style={{ color: 'var(--text-3)' }}>
                    {user?.email ?? ''}
                  </p>
                </div>
                <button onClick={logout} className="btn-icon shrink-0" aria-label="Log out" title="Log out">
                  <LogOut className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>
      </aside>
    </>
  )
}

// ── Sub-components ────────────────────────────────────────────

function NavSection({ label, children, collapsed }) {
  return (
    <div>
      {label && !collapsed && (
        <p className="section-label px-3 mb-1.5">{label}</p>
      )}
      <div className="space-y-0.5">{children}</div>
    </div>
  )
}

function SidebarNavItem({ to, icon: Icon, label, collapsed }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        clsx('nav-item', isActive && 'active', collapsed && 'justify-center px-0 w-full')
      }
      title={collapsed ? label : undefined}
    >
      <Icon className="w-5 h-5 shrink-0" />
      {!collapsed && <span>{label}</span>}
    </NavLink>
  )
}
