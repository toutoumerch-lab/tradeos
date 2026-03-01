import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * Theme store — manages dark / light mode.
 *
 * Persists choice to localStorage and syncs the `dark` class
 * on <html> so Tailwind's darkMode: 'class' picks it up.
 */
const useThemeStore = create(
  persist(
    (set, get) => ({
      theme: 'dark',   // 'dark' | 'light'

      /** Apply the stored theme to the DOM (call on app boot). */
      init() {
        const { theme } = get()
        applyTheme(theme)
      },

      toggleTheme() {
        const next = get().theme === 'dark' ? 'light' : 'dark'
        applyTheme(next)
        set({ theme: next })
      },

      setTheme(theme) {
        applyTheme(theme)
        set({ theme })
      },

      get isDark() {
        return get().theme === 'dark'
      },
    }),
    { name: 'tradeos:theme' },
  ),
)

/** Sync theme class to <html>. */
function applyTheme(theme) {
  const html = document.documentElement
  if (theme === 'dark') {
    html.classList.add('dark')
    html.classList.remove('light')
  } else {
    html.classList.remove('dark')
    html.classList.add('light')
  }
}

export default useThemeStore
