import { motion, useReducedMotion } from 'motion/react'
import { useBag } from '../lib/bagContext'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { Footer } from './Footer'
import { Header } from './Header'

/** Shared shell for every page: header, a softly fading page area, footer. */
export function Layout() {
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()
  const { count } = useBag()

  return (
    <>
      <Header bagCount={count} />
      {/* tabIndex -1 lets the skip link move keyboard focus here */}
      <main id="main" tabIndex={-1} className="outline-none">
        {reduceMotion ? (
          <Outlet />
        ) : (
          <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        )}
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  )
}
