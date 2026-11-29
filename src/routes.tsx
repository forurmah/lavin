import type { ComponentType } from 'react'
import type { RouteObject } from 'react-router'
import { BagProvider } from './components/BagProvider'
import { Layout } from './components/Layout'
import Home from './pages/Home'

/**
 * Each page's code is downloaded only when someone visits it (code splitting), so the first view
 * doesn't wait for the product, bag or contact pages. Home is the landing page, so it ships up front.
 */
function page(load: () => Promise<{ default: ComponentType }>) {
  return async () => ({ Component: (await load()).default })
}

/** v1 routes from docs/design/README.md. Exported separately so tests can use a memory router. */
export const routes: RouteObject[] = [
  {
    element: (
      <BagProvider>
        <Layout />
      </BagProvider>
    ),
    // shown for the split second a page's code is loading on the very first visit
    hydrateFallbackElement: <div className="min-h-screen bg-champagne" />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/shop/:category', lazy: page(() => import('./pages/Category')) },
      { path: '/product/:slug', lazy: page(() => import('./pages/Product')) },
      { path: '/bag', lazy: page(() => import('./pages/Bag')) },
      { path: '/ordering', lazy: page(() => import('./pages/Ordering')) },
      { path: '/about', lazy: page(() => import('./pages/About')) },
      { path: '/contact', lazy: page(() => import('./pages/Contact')) },
      { path: '*', lazy: page(() => import('./pages/NotFound')) },
    ],
  },
]
