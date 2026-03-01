import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import TopNav  from './TopNav'
import useThemeStore from '@store/themeStore'

/**
 * RootLayout — global page shell.
 *
 * Handles:
 *  ┌─────────────────────────────────────────┐
 *  │  Sidebar (fixed, collapsible)            │
 *  │  ┌──────────────────────────────────┐   │
 *  │  │  TopNav (sticky, 64px)           │   │
 *  │  │──────────────────────────────────│   │
 *  │  │  <Outlet /> — page content       │   │
 *  │  └──────────────────────────────────┘   │
 *  └─────────────────────────────────────────┘
 *
 * Responsive:
 *  - Mobile  (<lg): sidebar hidden, hamburger opens overlay
 *  - Desktop (lg+): sidebar always visible, collapsible to icon-only
 *
 * Sidebar collapse state persisted to localStorage.
 */
export default function RootLayout() {
  // Bootstrap theme from store on mount
  const { init } = useThemeStore()
  useEffect(() => { init() }, [init])

  // Sidebar state
  const [collapsed,   setCollapsed]   = useState(() => {
    try { return localStorage.getItem('tradeos:sidebar-collapsed') === 'true' } catch { return false }
  })
  const [mobileOpen, setMobileOpen]  = useState(false)

  const handleToggleCollapse = () => {
    setCollapsed((c) => {
      const next = !c
      try { localStorage.setItem('tradeos:sidebar-collapsed', String(next)) } catch {}
      return next
    })
  }

  // Close mobile sidebar on resize to desktop
  useEffect(() => {
    const handler = () => { if (window.innerWidth >= 1024) setMobileOpen(false) }
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])

  return (
    <div
      className="flex h-full overflow-hidden"
      style={{ backgroundColor: 'var(--bg-app)' }}
    >
      {/* Sidebar */}
      <Sidebar
        collapsed={collapsed}
        onToggle={handleToggleCollapse}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* Main content area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top navigation */}
        <TopNav onMobileMenuOpen={() => setMobileOpen(true)} />

        {/* Scrollable page content */}
        <main
          className="flex-1 overflow-y-auto"
          style={{ backgroundColor: 'var(--bg-app)' }}
        >
          {/* Page wrapper — consistent padding + max width */}
          <div className="max-w-[1600px] mx-auto px-4 md:px-6 py-6 animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
