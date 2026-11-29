// API response shapes. Must match server/src/types.ts exactly (the server is the source of truth).

export const CATEGORIES = ['perfume', 'makeup', 'accessory'] as const
export type Category = (typeof CATEGORIES)[number]

export const MOODS = ['fresh', 'floral', 'sweet', 'warm', 'woody'] as const
export type Mood = (typeof MOODS)[number]

export type ProductImage = {
  url: string
  alt: string | null
}

export type ProductListItem = {
  id: number
  slug: string
  code: string
  brand: string
  name: string
  category: Category
  subcategory: string | null
  mood: Mood | null
  inStock: boolean
  image: ProductImage | null
  /** Cheapest in-stock variant, or null while prices are confirmed in the DM. */
  fromPrice: number | null
}

export type Variant = {
  id: number
  label: string
  shadeHex: string | null
  price: number | null
  inStock: boolean
}

export type ProductDetail = ProductListItem & {
  description: string | null
  notes: { top: string | null; mid: string | null; base: string | null }
  images: ProductImage[]
  variants: Variant[]
}

export function isCategory(value: string | undefined): value is Category {
  return CATEGORIES.includes(value as Category)
}

export function isMood(value: string | null | undefined): value is Mood {
  return MOODS.includes(value as Mood)
}
