import { LazyMotion, m, MotionConfig, useReducedMotion } from 'motion/react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { useBag } from '../lib/bagContext'
import { Footer } from './Footer'
import { Header } from './Header'

const loadMotionFeatures = () => import('../lib/motionFeatures').then((mod) => mod.default)

/** Shared shell for every page: header, a softly fading page area, footer. */
export function Layout() {
  const { pathname } = useLocation()
  const reduceMotion = useReducedMotion()
  const { count } = useBag()

  return (
    // LazyMotion + `m` components: the animation engine arrives as a separate file after the first
    // paint, instead of in the main bundle. reducedMotion="user" respects prefers-reduced-motion everywhere.
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <Header bagCount={count} />
        {/* tabIndex -1 lets the skip link move keyboard focus here */}
        <main id="main" tabIndex={-1} className="outline-none">
          {reduceMotion ? (
            <Outlet />
          ) : (
            <m.div
              key={pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <Outlet />
            </m.div>
          )}
        </main>
        <Footer />
        <ScrollRestoration />
      </MotionConfig>
    </LazyMotion>
  )
}
