import catalogJson from '../data/catalog.json'
import type { Category, Mood, ProductDetail, ProductListItem } from '../types/product'

/**
 * The catalog is built into the site (src/data/catalog.json, made by `npm run export` in server/ from MySQL).
 * So the live site needs no database or API that could be down: products always load.
 *
 * The functions keep the API's names and shapes, and stay async, so pages don't care where data comes from.
 * Switching back to the live API later (admin panel, v2) means changing only this file.
 */
type CatalogEntry = ProductDetail & { featured: boolean }
const catalog = catalogJson as CatalogEntry[]

export type ProductQuery = {
  category?: Category
  sub?: string
  mood?: Mood
  featured?: boolean
  limit?: number
}

function toListItem(p: CatalogEntry): ProductListItem {
  const { id, slug, code, brand, name, category, subcategory, mood, inStock, image, fromPrice } = p
  return { id, slug, code, brand, name, category, subcategory, mood, inStock, image, fromPrice }
}

/** Same filters as GET /api/products: every given filter must match; order is the shop's sort order. */
export function listProducts(query: ProductQuery = {}): ProductListItem[] {
  return catalog
    .filter((p) => query.category === undefined || p.category === query.category)
    .filter((p) => query.sub === undefined || p.subcategory === query.sub)
    .filter((p) => query.mood === undefined || p.mood === query.mood)
    .filter((p) => query.featured === undefined || p.featured === query.featured)
    .slice(0, query.limit ?? 60)
    .map(toListItem)
}

export function findProduct(slug: string): ProductDetail | null {
  const entry = catalog.find((p) => p.slug === slug)
  if (!entry) return null
  const { featured: _featured, ...product } = entry
  return product
}

// Async versions for pages that use useAsync. The signal is accepted so the call sites stay as they were.
export async function getProducts(query: ProductQuery = {}, _signal?: AbortSignal): Promise<ProductListItem[]> {
  return listProducts(query)
}

/** One product, or null when the slug doesn't exist (so the page can show its 404). */
export async function getProduct(slug: string, _signal?: AbortSignal): Promise<ProductDetail | null> {
  return findProduct(slug)
}
