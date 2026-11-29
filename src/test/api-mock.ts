import { vi } from 'vitest'
import type { ProductDetail, ProductListItem } from '../types/product'

export const bestOf: ProductDetail = {
  id: 13,
  slug: 'chevignon-best-of',
  code: 'LV-13',
  brand: 'شوینیون',
  name: 'Best of Chevignon',
  category: 'perfume',
  subcategory: 'men',
  mood: 'fresh',
  inStock: true,
  image: { url: '/uploads/demo/chevignon-best-of-1.svg', alt: 'تصویر نمایشی' },
  fromPrice: null,
  description: 'رایحه‌ای مرکباتی و چوبی.',
  notes: { top: 'نارنج، سدر', mid: null, base: null },
  images: [{ url: '/uploads/demo/chevignon-best-of-1.svg', alt: 'تصویر نمایشی' }],
  variants: [{ id: 13, label: 'ادو تویلت', shadeHex: null, price: null, inStock: true }],
}

function listItem(p: ProductDetail): ProductListItem {
  const { id, slug, code, brand, name, category, subcategory, mood, inStock, image, fromPrice } = p
  return { id, slug, code, brand, name, category, subcategory, mood, inStock, image, fromPrice }
}

/** A fake API: lists return Best of Chevignon (unless the category is not perfume), details 404 for unknown slugs. */
export function mockApi() {
  const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
    const url = new URL(String(input), 'http://localhost')
    const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status })

    if (url.pathname === '/api/products') {
      const category = url.searchParams.get('category')
      return json(category && category !== 'perfume' ? [] : [listItem(bestOf)])
    }
    if (url.pathname === `/api/products/${bestOf.slug}`) return json(bestOf)
    return json({ error: 'not_found' }, 404)
  })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}
