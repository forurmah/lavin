import { describe, expect, it } from 'vitest'
import catalog from '../data/catalog.json'
import { findProduct, listProducts } from './api'

describe('listProducts (same filters as GET /api/products)', () => {
  it('returns every product in the shop order by default', () => {
    const all = listProducts()
    expect(all).toHaveLength(catalog.length)
    expect(all[0]?.code).toBe('LV-01')
  })

  it('filters by category, subcategory and mood together', () => {
    const result = listProducts({ category: 'perfume', sub: 'men', mood: 'fresh' })
    expect(result.length).toBeGreaterThan(0)
    expect(result.every((p) => p.category === 'perfume' && p.subcategory === 'men' && p.mood === 'fresh')).toBe(true)
  })

  it('returns the featured products, limited', () => {
    const featured = listProducts({ featured: true, limit: 6 })
    expect(featured).toHaveLength(6)
    expect(listProducts({ featured: true, limit: 2 })).toHaveLength(2)
  })

  it('returns list items without detail fields (the list shape)', () => {
    const item = listProducts()[0]
    expect(item).not.toHaveProperty('variants')
    expect(item).not.toHaveProperty('featured')
  })
})

describe('findProduct', () => {
  it('returns one product with variants and images', () => {
    const product = findProduct('chevignon-best-of')
    expect(product?.code).toBe('LV-13')
    expect(product?.variants.length).toBeGreaterThan(0)
    expect(product).not.toHaveProperty('featured')
  })

  it('returns null for an unknown slug', () => {
    expect(findProduct('no-such-perfume')).toBeNull()
  })
})

// Guard: the site ships with its catalog built in, so a broken export must fail here, not on a customer's phone.
describe('exported catalog (src/data/catalog.json)', () => {
  it('has products, each with a unique code and slug and at least one variant', () => {
    expect(catalog.length).toBeGreaterThan(0)
    expect(new Set(catalog.map((p) => p.code)).size).toBe(catalog.length)
    expect(new Set(catalog.map((p) => p.slug)).size).toBe(catalog.length)
    expect(catalog.every((p) => p.variants.length > 0)).toBe(true)
  })

  it('has every image file in public/uploads (run `npm run export` in server/ if this fails)', () => {
    const files = catalog.flatMap((p) => p.images.map((img) => decodeURIComponent(img.url)))
    const withSmall = files.flatMap((f) => (f.endsWith('-800.webp') ? [f, f.replace(/-800\.webp$/, '-400.webp')] : [f]))
    // Vite lists the files that really exist in public/uploads (keys like /public/uploads/products/x.webp)
    const present = new Set(Object.keys(import.meta.glob('/public/uploads/**/*')).map((k) => k.replace(/^\/public/, '')))
    const missing = withSmall.filter((url) => !present.has(url))
    expect(missing).toEqual([])
  })
})
