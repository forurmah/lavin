import { describe, expect, it, vi } from 'vitest'
import { ApiError, getProduct, getProducts } from './api'

function mockFetch(status: number, body: unknown) {
  const fetchMock = vi.fn(async (_input: RequestInfo | URL, _init?: RequestInit) => new Response(JSON.stringify(body), { status }))
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

describe('getProducts', () => {
  it('calls the list endpoint without a query string by default', async () => {
    const fetchMock = mockFetch(200, [])
    await getProducts()
    expect(fetchMock.mock.calls[0]?.[0]).toBe('/api/products')
  })

  it('turns filters into query parameters', async () => {
    const fetchMock = mockFetch(200, [])
    await getProducts({ category: 'perfume', sub: 'men', mood: 'fresh', featured: true, limit: 6 })
    expect(fetchMock.mock.calls[0]?.[0]).toBe('/api/products?category=perfume&sub=men&mood=fresh&featured=1&limit=6')
  })

  it('throws an ApiError with the status on a failed response', async () => {
    mockFetch(500, { error: 'internal_error' })
    await expect(getProducts()).rejects.toMatchObject({ name: 'ApiError', status: 500 })
  })

  it('reports a network failure as status 0', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Promise.reject(new TypeError('Failed to fetch'))))
    const error = await getProducts().catch((e: unknown) => e)
    expect(error).toBeInstanceOf(ApiError)
    expect((error as ApiError).status).toBe(0)
  })
})

describe('getProduct', () => {
  it('returns the product', async () => {
    mockFetch(200, { slug: 'chevignon-best-of' })
    await expect(getProduct('chevignon-best-of')).resolves.toMatchObject({ slug: 'chevignon-best-of' })
  })

  it('returns null for an unknown slug', async () => {
    mockFetch(404, { error: 'not_found' })
    await expect(getProduct('nope')).resolves.toBeNull()
  })

  it('still throws on a server error', async () => {
    mockFetch(500, { error: 'internal_error' })
    await expect(getProduct('chevignon-best-of')).rejects.toBeInstanceOf(ApiError)
  })
})
