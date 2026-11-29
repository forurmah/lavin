import type { ImageRow, ProductDetailRow, ProductRow, VariantRow } from './sql/rows.js'
import type { ProductDetail, ProductImage, ProductListItem, Variant } from './types.js'

// The ONE place where database rows become API objects:
// TINYINT(1) → boolean, filename → /uploads/<filename>, snake_case → camelCase.

export function toBool(value: number): boolean {
  return value === 1
}

/** "demo/best-of-1.svg" → "/uploads/demo/best-of-1.svg", each path segment URL-encoded. */
export function uploadUrl(filename: string): string {
  return '/uploads/' + filename.split('/').map(encodeURIComponent).join('/')
}

function image(filename: string, alt: string | null): ProductImage {
  return { url: uploadUrl(filename), alt }
}

export function toListItem(row: ProductRow): ProductListItem {
  return {
    id: row.id,
    slug: row.slug,
    code: row.code,
    brand: row.brand,
    name: row.name,
    category: row.category,
    subcategory: row.subcategory,
    mood: row.mood,
    inStock: toBool(row.in_stock),
    image: row.image_filename ? image(row.image_filename, row.image_alt) : null,
    fromPrice: row.from_price === null ? null : Number(row.from_price),
  }
}

export function toVariant(row: VariantRow): Variant {
  return {
    id: row.id,
    label: row.label,
    shadeHex: row.shade_hex,
    price: row.price_toman === null ? null : Number(row.price_toman),
    inStock: toBool(row.in_stock),
  }
}

export function toDetail(row: ProductDetailRow, variants: VariantRow[], images: ImageRow[]): ProductDetail {
  return {
    ...toListItem(row),
    description: row.description,
    notes: { top: row.notes_top, mid: row.notes_mid, base: row.notes_base },
    images: images.map((img) => image(img.filename, img.alt)),
    variants: variants.map(toVariant),
  }
}
