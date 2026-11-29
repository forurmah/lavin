import { pool } from '../db.js'
import { toDetail, toListItem } from '../mappers.js'
import type { Category, Mood, ProductDetail, ProductListItem } from '../types.js'
import type { ImageRow, ProductDetailRow, ProductRow, VariantRow } from './rows.js'

// Every value reaches MySQL through a `?` placeholder. mysql2 escapes it, so user input can never
// change the shape of the SQL (that is what prevents SQL injection). No string is ever glued into SQL.

export type ListFilters = {
  category?: Category
  sub?: string
  mood?: Mood
  featured?: boolean
  limit: number
}

// Shared columns: each product with its first image and cheapest in-stock price.
// Correlated subqueries keep this ONE query for the whole list — no query per product (no N+1).
const PRODUCT_COLUMNS = `
  p.id, p.slug, p.code, p.brand, p.name, p.category, p.subcategory, p.mood, p.in_stock,
  img.filename AS image_filename,
  img.alt AS image_alt,
  (SELECT MIN(v.price_toman) FROM variants v WHERE v.product_id = p.id AND v.in_stock = 1) AS from_price`

const FIRST_IMAGE_JOIN = `
  LEFT JOIN product_images img ON img.id = (
    SELECT i.id FROM product_images i WHERE i.product_id = p.id ORDER BY i.sort_order, i.id LIMIT 1
  )`

// "(? IS NULL OR col = ?)" means: when a filter is not given, that line matches every row.
// So the SQL text is always the same; only the values change.
const LIST_SQL = `
  SELECT ${PRODUCT_COLUMNS}
  FROM products p
  ${FIRST_IMAGE_JOIN}
  WHERE (? IS NULL OR p.category = ?)
    AND (? IS NULL OR p.subcategory = ?)
    AND (? IS NULL OR p.mood = ?)
    AND (? IS NULL OR p.featured = ?)
  ORDER BY p.sort_order, p.id
  LIMIT ?`

export async function listProducts(filters: ListFilters): Promise<ProductListItem[]> {
  const category = filters.category ?? null
  const sub = filters.sub ?? null
  const mood = filters.mood ?? null
  const featured = filters.featured === undefined ? null : filters.featured ? 1 : 0

  const [rows] = await pool.query<ProductRow[]>(LIST_SQL, [
    category, category,
    sub, sub,
    mood, mood,
    featured, featured,
    filters.limit,
  ])
  return rows.map(toListItem)
}

const DETAIL_SQL = `
  SELECT ${PRODUCT_COLUMNS},
    p.description, p.notes_top, p.notes_mid, p.notes_base
  FROM products p
  ${FIRST_IMAGE_JOIN}
  WHERE p.slug = ?
  LIMIT 1`

const VARIANTS_SQL = `
  SELECT id, label, shade_hex, price_toman, in_stock
  FROM variants
  WHERE product_id = ?
  ORDER BY sort_order, id`

const IMAGES_SQL = `
  SELECT filename, alt
  FROM product_images
  WHERE product_id = ?
  ORDER BY sort_order, id`

/** One product with all variants and images, or null for an unknown slug. Three queries, fixed. */
export async function getProductBySlug(slug: string): Promise<ProductDetail | null> {
  const [products] = await pool.query<ProductDetailRow[]>(DETAIL_SQL, [slug])
  const product = products[0]
  if (!product) return null

  const [[variants], [images]] = await Promise.all([
    pool.query<VariantRow[]>(VARIANTS_SQL, [product.id]),
    pool.query<ImageRow[]>(IMAGES_SQL, [product.id]),
  ])
  return toDetail(product, variants, images)
}
