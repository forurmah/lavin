import type { RouteObject } from 'react-router'
import { BagProvider } from './components/BagProvider'
import { Layout } from './components/Layout'
import About from './pages/About'
import Bag from './pages/Bag'
import Category from './pages/Category'
import Contact from './pages/Contact'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Ordering from './pages/Ordering'
import Product from './pages/Product'

/** v1 routes from docs/design/README.md. Exported separately so tests can use a memory router. */
export const routes: RouteObject[] = [
  {
    element: (
      <BagProvider>
        <Layout />
      </BagProvider>
    ),
    children: [
      { path: '/', element: <Home /> },
      { path: '/shop/:category', element: <Category /> },
      { path: '/product/:slug', element: <Product /> },
      { path: '/bag', element: <Bag /> },
      { path: '/ordering', element: <Ordering /> },
      { path: '/about', element: <About /> },
      { path: '/contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
