import { useState, useRef, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  Menu,
  Sun,
  Moon,
  Bell,
  Search,
  ChevronDown,
  LogOut,
  User,
  Settings,
} from 'lucide-react'
import { clsx } from 'clsx'
import useThemeStore from '@store/themeStore'
import useAuthStore from '@store/authStore'

// ── Page title map ────────────────────────────────────────────
const PAGE_TITLES = {
  '/':          'Dashboard',
  '/firms':     'Discover Firms',
  '/compare':   'Compare',
  '/watchlist': 'Watchlist',
  '/settings':  'Settings',
  '/profile':   'Profile',
}

// ── TopNav component ──────────────────────────────────────────
export default function TopNav({ onMobileMenuOpen }) {
  const { theme, toggleTheme } = useThemeStore()
  const { user, logout } = useAuthStore()
  const location = useLocation()
  const isDark = theme === 'dark'

  const pageTitle = PAGE_TITLES[location.pathname] ?? 'TradeOS'

  const [searchFocused, setSearchFocused] = useState(false)
  const [userMenuOpen,  setUserMenuOpen]  = useState(false)
  const userMenuRef = useRef(null)

  // Close user dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <header
      className="sticky top-0 z-20 h-16 flex items-center gap-4 px-4 md:px-6 shrink-0 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'var(--topnav-bg)',
        borderColor:     'var(--border-soft)',
      }}
    >
      {/* ── Mobile hamburger ─────────────────────────────────── */}
      <button
        onClick={onMobileMenuOpen}
        className="btn-icon lg:hidden"
        aria-label="Open navigation"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* ── Page title ───────────────────────────────────────── */}
      <div className="flex-1 min-w-0">
        <h1
          className="font-display font-bold text-lg truncate leading-none"
          style={{ color: 'var(--text-1)' }}
        >
          {pageTitle}
        </h1>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>
          TradeOS · Prop Firm OS
        </p>
      </div>

      {/* ── Search bar ───────────────────────────────────────── */}
      <div className={clsx('relative hidden sm:flex items-center', searchFocused && 'flex-1 max-w-sm')}>
        <Search
          className="absolute left-3 w-4 h-4 pointer-events-none"
          style={{ color: 'var(--text-3)' }}
        />
        <input
          type="search"
          placeholder="Search firms…"
          className="nav-input pl-9 w-48 focus:w-full transition-all duration-200"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          aria-label="Search prop firms"
        />
      </div>

      {/* ── Right actions ────────────────────────────────────── */}
      <div className="flex items-center gap-1.5">

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="btn-icon"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
        >
          {isDark
            ? <Sun  className="w-4 h-4 text-amber-400" />
            : <Moon className="w-4 h-4 text-brand-400" />
          }
        </button>

        {/* Notification bell */}
        <button className="btn-icon relative" aria-label="Notifications">
          <Bell className="w-4 h-4" />
          {/* Unread dot */}
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-brand-500 rounded-full ring-2 ring-[var(--topnav-bg)]" />
        </button>

        {/* User menu */}
        <div className="relative ml-1" ref={userMenuRef}>
          <button
            onClick={() => setUserMenuOpen((o) => !o)}
            className={clsx(
              'flex items-center gap-2 px-2 py-1.5 rounded-xl transition-all duration-150',
              userMenuOpen ? 'bg-[var(--bg-hover)]' : 'hover:bg-[var(--bg-hover)]',
            )}
            aria-label="User menu"
          >
            {/* Avatar */}
            <div className="w-7 h-7 rounded-lg bg-brand-500/20 border border-brand-500/30 flex items-center justify-center text-brand-400 text-xs font-bold">
              {user?.username?.[0]?.toUpperCase() ?? 'U'}
            </div>
            <span className="text-sm font-medium hidden md:block" style={{ color: 'var(--text-1)' }}>
              {user?.username ?? 'Trader'}
            </span>
            <ChevronDown
              className={clsx('w-3.5 h-3.5 transition-transform duration-150 hidden md:block', userMenuOpen && 'rotate-180')}
              style={{ color: 'var(--text-3)' }}
            />
          </button>

          {/* Dropdown */}
          {userMenuOpen && (
            <div
              className="absolute right-0 top-full mt-2 w-52 rounded-xl shadow-card-hover border py-1.5 z-50 animate-fade-in"
              style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-soft)' }}
            >
              {/* User info */}
              <div className="px-4 py-2.5 border-b" style={{ borderColor: 'var(--border-soft)' }}>
                <p className="text-sm font-semibold" style={{ color: 'var(--text-1)' }}>
                  {user?.fullName ?? user?.username ?? 'Trader'}
                </p>
                <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--text-3)' }}>
                  {user?.email ?? ''}
                </p>
              </div>

              {/* Items */}
              <DropdownItem icon={User}     label="Profile"  to="/profile"  />
              <DropdownItem icon={Settings} label="Settings" to="/settings" />

              <div className="border-t my-1" style={{ borderColor: 'var(--border-soft)' }} />

              <button
                onClick={() => { setUserMenuOpen(false); logout() }}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-loss hover:bg-loss/10 transition-colors duration-150"
              >
                <LogOut className="w-4 h-4" />
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

// ── Dropdown item helper ──────────────────────────────────────
function DropdownItem({ icon: Icon, label }) {
  return (
    <button
      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium transition-colors duration-150"
      style={{ color: 'var(--text-2)' }}
      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-hover)' }}
      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  )
}
