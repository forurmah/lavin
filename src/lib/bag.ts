import type { BagItem } from '../types/bag'

export const MAX_QTY = 9
const STORAGE_KEY = 'lavin-bag-v1'

export type BagAction =
  | { type: 'add'; item: BagItem }
  | { type: 'setQty'; variantId: number; qty: number }
  | { type: 'remove'; variantId: number }
  | { type: 'clear' }
  | { type: 'replace'; items: BagItem[] }

function clampQty(qty: number): number {
  return Math.min(MAX_QTY, Math.max(1, Math.round(qty)))
}

/** Pure state transitions for the bag. One line per variant; adding the same variant again adds to its quantity. */
export function bagReducer(items: BagItem[], action: BagAction): BagItem[] {
  switch (action.type) {
    case 'add': {
      const existing = items.find((it) => it.variantId === action.item.variantId)
      if (!existing) return [...items, { ...action.item, qty: clampQty(action.item.qty) }]
      return items.map((it) =>
        it.variantId === action.item.variantId ? { ...it, qty: clampQty(it.qty + action.item.qty) } : it,
      )
    }
    case 'setQty':
      return items.map((it) => (it.variantId === action.variantId ? { ...it, qty: clampQty(action.qty) } : it))
    case 'remove':
      return items.filter((it) => it.variantId !== action.variantId)
    case 'clear':
      return []
    case 'replace':
      return action.items
  }
}

export function countItems(items: readonly BagItem[]): number {
  return items.reduce((sum, it) => sum + it.qty, 0)
}

function isBagItem(value: unknown): value is BagItem {
  if (typeof value !== 'object' || value === null) return false
  const v = value as Record<string, unknown>
  return (
    typeof v.variantId === 'number' &&
    typeof v.productId === 'number' &&
    typeof v.qty === 'number' &&
    typeof v.slug === 'string' &&
    typeof v.code === 'string' &&
    typeof v.brand === 'string' &&
    typeof v.name === 'string' &&
    typeof v.variantLabel === 'string' &&
    (typeof v.imageUrl === 'string' || v.imageUrl === null)
  )
}

/** Reads the saved bag. Private browsing, blocked storage or an old/corrupt value all give an empty bag. */
export function readStoredBag(raw?: string | null): BagItem[] {
  try {
    const text = raw === undefined ? window.localStorage.getItem(STORAGE_KEY) : raw
    if (!text) return []
    const parsed: unknown = JSON.parse(text)
    return Array.isArray(parsed) ? parsed.filter(isBagItem).map((it) => ({ ...it, qty: clampQty(it.qty) })) : []
  } catch {
    return []
  }
}

export function writeStoredBag(items: readonly BagItem[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Storage full or blocked (e.g. some in-app browsers). The bag still works for this visit.
  }
}

export const BAG_STORAGE_KEY = STORAGE_KEY
