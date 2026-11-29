import { describe, expect, it } from 'vitest'
import type { BagItem } from '../types/bag'
import { bagReducer, countItems, readStoredBag } from './bag'

const item = (variantId: number, qty = 1): BagItem => ({
  variantId,
  productId: variantId,
  slug: `p-${variantId}`,
  code: `LV-${variantId}`,
  brand: 'شوینیون',
  name: `Product ${variantId}`,
  variantLabel: 'ادو تویلت',
  imageUrl: null,
  qty,
})

describe('bagReducer', () => {
  it('adds a new variant', () => {
    expect(bagReducer([], { type: 'add', item: item(1) })).toEqual([item(1)])
  })

  it('adds to the quantity when the same variant is added again', () => {
    const items = bagReducer([item(1, 2)], { type: 'add', item: item(1, 3) })
    expect(items).toHaveLength(1)
    expect(items[0]?.qty).toBe(5)
  })

  it('never goes above 9 or below 1', () => {
    expect(bagReducer([item(1, 8)], { type: 'add', item: item(1, 5) })[0]?.qty).toBe(9)
    expect(bagReducer([item(1)], { type: 'setQty', variantId: 1, qty: 0 })[0]?.qty).toBe(1)
    expect(bagReducer([item(1)], { type: 'setQty', variantId: 1, qty: 42 })[0]?.qty).toBe(9)
  })

  it('removes one line and clears all', () => {
    expect(bagReducer([item(1), item(2)], { type: 'remove', variantId: 1 })).toEqual([item(2)])
    expect(bagReducer([item(1), item(2)], { type: 'clear' })).toEqual([])
  })

  it('does not change the previous state', () => {
    const before = [item(1)]
    bagReducer(before, { type: 'setQty', variantId: 1, qty: 4 })
    expect(before[0]?.qty).toBe(1)
  })
})

describe('countItems', () => {
  it('adds up the quantities', () => {
    expect(countItems([item(1, 2), item(2, 3)])).toBe(5)
  })
})

describe('readStoredBag', () => {
  it('reads a saved bag', () => {
    expect(readStoredBag(JSON.stringify([item(1, 2)]))).toEqual([item(1, 2)])
  })

  it('gives an empty bag for nothing, broken JSON or the wrong shape', () => {
    expect(readStoredBag(null)).toEqual([])
    expect(readStoredBag('{not json')).toEqual([])
    expect(readStoredBag(JSON.stringify({ items: [] }))).toEqual([])
  })

  it('drops lines that are not valid items', () => {
    expect(readStoredBag(JSON.stringify([item(1), { variantId: 'x' }]))).toEqual([item(1)])
  })
})
