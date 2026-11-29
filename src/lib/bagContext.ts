import { createContext, useContext } from 'react'
import type { BagItem } from '../types/bag'

export type BagApi = {
  items: BagItem[]
  /** Total number of pieces (the header count). */
  count: number
  add: (item: BagItem) => void
  setQty: (variantId: number, qty: number) => void
  remove: (variantId: number) => void
  clear: () => void
}

export const BagContext = createContext<BagApi | null>(null)

export function useBag(): BagApi {
  const bag = useContext(BagContext)
  if (!bag) throw new Error('useBag must be used inside <BagProvider>')
  return bag
}
