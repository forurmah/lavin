import type { Category, Mood, ProductDetail, ProductListItem } from '../types/product'

/** Any failed API call. `status` is 0 when the network itself failed. */
export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

/**
 * The one place that talks to the API. Paths are relative (/api/...): in development Vite forwards
 * them to the API on port 4000, in production the same server answers both.
 */
async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  let res: Response
  try {
    res = await fetch(path, { signal, headers: { Accept: 'application/json' } })
  } catch (err) {
    if (signal?.aborted) throw err
    throw new ApiError(0, 'Network request failed')
  }
  if (!res.ok) throw new ApiError(res.status, `GET ${path} failed with ${res.status}`)
  return (await res.json()) as T
}

export type ProductQuery = {
  category?: Category
  sub?: string
  mood?: Mood
  featured?: boolean
  limit?: number
}

export function getProducts(query: ProductQuery = {}, signal?: AbortSignal): Promise<ProductListItem[]> {
  const params = new URLSearchParams()
  if (query.category) params.set('category', query.category)
  if (query.sub) params.set('sub', query.sub)
  if (query.mood) params.set('mood', query.mood)
  if (query.featured !== undefined) params.set('featured', query.featured ? '1' : '0')
  if (query.limit !== undefined) params.set('limit', String(query.limit))
  const search = params.toString()
  return getJson<ProductListItem[]>(`/api/products${search ? `?${search}` : ''}`, signal)
}

/** One product, or null when the slug doesn't exist (so the page can show its 404). */
export async function getProduct(slug: string, signal?: AbortSignal): Promise<ProductDetail | null> {
  try {
    return await getJson<ProductDetail>(`/api/products/${encodeURIComponent(slug)}`, signal)
  } catch (err) {
    // the API answers 400 for a malformed slug and 404 for an unknown one: both mean "no such product"
    if (err instanceof ApiError && (err.status === 404 || err.status === 400)) return null
    throw err
  }
}
