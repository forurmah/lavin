import express from 'express'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { errorHandler, HttpError } from './errors.js'
import { productsRouter } from './routes/products.js'

// Paths work from both src/ (tsx, tests) and dist/ (built), because both sit one level below server/.
const uploadsDir = fileURLToPath(new URL('../uploads', import.meta.url))
const siteDir = fileURLToPath(new URL('../../dist', import.meta.url))

type AppOptions = {
  /** Also serve the built frontend (../dist) with a fallback for client-side routes. For demos and production. */
  serveSite?: boolean
}

export function createApp({ serveSite = false }: AppOptions = {}) {
  const app = express()
  app.disable('x-powered-by')
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff')
    next()
  })

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true })
  })
  app.use('/api/products', productsRouter)
  app.use('/api', () => {
    throw new HttpError(404, 'Unknown API route')
  })

  // Product photos, read-only. fallthrough:false turns a missing file into a 404 right here.
  app.use('/uploads', express.static(uploadsDir, { index: false, dotfiles: 'deny', maxAge: '7d', fallthrough: false }))

  if (serveSite && existsSync(siteDir)) {
    // Hashed files in /assets never change, so browsers may cache them for a year.
    app.use('/assets', express.static(`${siteDir}/assets`, { immutable: true, maxAge: '1y', fallthrough: false }))
    app.use(express.static(siteDir, { index: false, maxAge: '1h' }))
    // Any other GET (e.g. /bag after a hard refresh) gets index.html; React Router takes over.
    app.use((req, res, next) => {
      if (req.method !== 'GET') return next()
      res.setHeader('Cache-Control', 'no-cache')
      res.sendFile('index.html', { root: siteDir })
    })
  }

  app.use(errorHandler)
  return app
}
