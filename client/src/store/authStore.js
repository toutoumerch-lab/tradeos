import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { TOKEN_KEY, USER_KEY } from '@lib/constants'

/**
 * Auth store — global authentication state.
 *
 * Persisted to localStorage so session survives page refresh.
 * Token is also mirrored to localStorage[TOKEN_KEY] for
 * the Axios client interceptor.
 */
const useAuthStore = create(
  persist(
    (set) => ({
      user:  null,
      token: null,
      isAuthenticated: false,

      /** Call after a successful login / register response */
      setAuth: ({ user, token }) => {
        localStorage.setItem(TOKEN_KEY, token)
        set({ user, token, isAuthenticated: true })
      },

      /** Update profile fields without full re-login */
      setUser: (updates) =>
        set((state) => ({ user: { ...state.user, ...updates } })),

      /** Clear session on logout */
      logout: () => {
        localStorage.removeItem(TOKEN_KEY)
        set({ user: null, token: null, isAuthenticated: false })
      },
    }),
    {
      name: USER_KEY,
      // Only persist non-sensitive user info, not raw token
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    },
  ),
)

export default useAuthStore
