import type { RowDataPacket } from 'mysql2'
import type { Category, Mood } from '../types.js'

// Rows exactly as MySQL returns them: snake_case, TINYINT(1) as 0/1.
// mappers.ts turns them into the API shapes in types.ts.

export interface ProductRow extends RowDataPacket {
  id: number
  slug: string
  code: string
  brand: string
  name: string
  category: Category
  subcategory: string | null
  mood: Mood | null
  in_stock: number
  image_filename: string | null
  image_alt: string | null
  from_price: number | null
}

export interface ProductDetailRow extends ProductRow {
  description: string | null
  notes_top: string | null
  notes_mid: string | null
  notes_base: string | null
}

export interface VariantRow extends RowDataPacket {
  id: number
  label: string
  shade_hex: string | null
  price_toman: number | null
  in_stock: number
}

export interface ImageRow extends RowDataPacket {
  filename: string
  alt: string | null
}
