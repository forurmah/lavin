import type { Server } from 'node:http'
import { request as httpRequest } from 'node:http'
import type { AddressInfo } from 'node:net'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import { createApp } from '../src/app.js'
import { pool } from '../src/db.js'
import type { ProductDetail, ProductListItem } from '../src/types.js'

let server: Server
let base = ''

beforeAll(async () => {
  server = createApp().listen(0, '127.0.0.1')
  await new Promise<void>((resolve) => server.once('listening', () => resolve()))
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
})

afterAll(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()))
  await pool.end()
})

async function getJson<T>(path: string): Promise<{ status: number; body: T }> {
  const res = await fetch(base + path)
  return { status: res.status, body: (await res.json()) as T }
}

describe('GET /api/health', () => {
  it('says the server is up', async () => {
    const { status, body } = await getJson<{ ok: boolean }>('/api/health')
    expect(status).toBe(200)
    expect(body).toEqual({ ok: true })
  })
})

describe('GET /api/products', () => {
  it('returns products in the contract shape', async () => {
    const { status, body } = await getJson<ProductListItem[]>('/api/products')
    expect(status).toBe(200)
    expect(body.length).toBeGreaterThan(0)
    for (const p of body) {
      expect(typeof p.inStock).toBe('boolean')
      expect(p.code).toMatch(/^[A-Z]+-\d+$/)
      if (p.image) expect(p.image.url).toMatch(/^\/uploads\//)
    }
  })

  it('runs ONE query for the whole list (no N+1)', async () => {
    const spy = vi.spyOn(pool, 'query')
    await getJson('/api/products')
    expect(spy).toHaveBeenCalledTimes(1)
    spy.mockRestore()
  })

  it('filters by category', async () => {
    const { body } = await getJson<ProductListItem[]>('/api/products?category=perfume')
    expect(body.length).toBeGreaterThan(0)
    expect(body.every((p) => p.category === 'perfume')).toBe(true)
  })

  it('filters by category and subcategory together', async () => {
    const { body } = await getJson<ProductListItem[]>('/api/products?category=perfume&sub=men')
    expect(body.length).toBeGreaterThan(0)
    expect(body.every((p) => p.category === 'perfume' && p.subcategory === 'men')).toBe(true)
  })

  it('filters by mood', async () => {
    const { body } = await getJson<ProductListItem[]>('/api/products?mood=fresh')
    expect(body.length).toBeGreaterThan(0)
    expect(body.every((p) => p.mood === 'fresh')).toBe(true)
  })

  it('returns only featured products when asked', async () => {
    const all = await getJson<ProductListItem[]>('/api/products')
    const featured = await getJson<ProductListItem[]>('/api/products?featured=1')
    expect(featured.body.length).toBeGreaterThan(0)
    expect(featured.body.length).toBeLessThan(all.body.length)
  })

  it('respects limit', async () => {
    const { body } = await getJson<ProductListItem[]>('/api/products?limit=2')
    expect(body).toHaveLength(2)
  })

  it.each([
    ['unknown category', '/api/products?category=shoes'],
    ['category sent twice', '/api/products?category=perfume&category=makeup'],
    ['limit of zero', '/api/products?limit=0'],
    ['limit too large', '/api/products?limit=1000'],
    ['limit not a number', '/api/products?limit=abc'],
    ['SQL in a filter', `/api/products?sub=${encodeURIComponent("men' OR '1'='1")}`],
  ])('rejects %s with 400', async (_name, path) => {
    const { status, body } = await getJson<{ error: string }>(path)
    expect(status).toBe(400)
    expect(body.error).toBe('bad_request')
  })
})

describe('GET /api/products/:slug', () => {
  it('returns one product with variants and images', async () => {
    const { status, body } = await getJson<ProductDetail>('/api/products/chevignon-best-of')
    expect(status).toBe(200)
    expect(body.code).toBe('LV-13')
    expect(body.variants.length).toBeGreaterThan(0)
    expect(body.images.length).toBeGreaterThan(0)
    expect(typeof body.variants[0]?.inStock).toBe('boolean')
    expect(body.notes).toHaveProperty('top')
  })

  it('returns 404 for an unknown slug', async () => {
    const { status, body } = await getJson<{ error: string }>('/api/products/no-such-perfume')
    expect(status).toBe(404)
    expect(body.error).toBe('not_found')
  })

  it('returns 400 for a malformed slug', async () => {
    const { status } = await getJson('/api/products/' + encodeURIComponent('Best Of!'))
    expect(status).toBe(400)
  })
})

describe('other routes', () => {
  it('answers unknown API routes with JSON 404', async () => {
    const { status, body } = await getJson<{ error: string }>('/api/nope')
    expect(status).toBe(404)
    expect(body.error).toBe('not_found')
  })

  it('serves product images', async () => {
    const res = await fetch(base + '/uploads/demo/chevignon-best-of-1.svg')
    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toContain('image/svg+xml')
  })

  it('does not let /uploads reach files outside the folder', async () => {
    // fetch() would clean up "..", so send the raw path with node:http
    const { status, body } = await new Promise<{ status: number; body: string }>((resolve, reject) => {
      const url = new URL(base)
      const req = httpRequest({ host: url.hostname, port: url.port, path: '/uploads/..%2f.env' }, (res) => {
        let data = ''
        res.on('data', (chunk) => (data += chunk))
        res.on('end', () => resolve({ status: res.statusCode ?? 0, body: data }))
      })
      req.on('error', reject)
      req.end()
    })
    expect(status).toBeGreaterThanOrEqual(400)
    expect(body).not.toContain('DB_PASSWORD')
  })
})
