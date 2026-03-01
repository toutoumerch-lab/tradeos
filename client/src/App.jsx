import { RouterProvider } from 'react-router-dom'
import { useEffect } from 'react'
import { router } from './router'
import useThemeStore from '@store/themeStore'

/**
 * App — root component.
 *
 * Bootstraps the theme before rendering the router so there's no
 * flash of wrong theme on initial load.
 */
function App() {
  const init = useThemeStore((s) => s.init)
  useEffect(() => { init() }, [init])

  return <RouterProvider router={router} />
}

export default App
