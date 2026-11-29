import { useEffect, useMemo, useReducer, type ReactNode } from 'react'
import { BAG_STORAGE_KEY, bagReducer, countItems, readStoredBag, writeStoredBag } from '../lib/bag'
import { BagContext, type BagApi } from '../lib/bagContext'

type BagProviderProps = {
  children: ReactNode
}

/** Holds the bag for the whole site and keeps it in localStorage, so it survives a refresh. */
export function BagProvider({ children }: BagProviderProps) {
  const [items, dispatch] = useReducer(bagReducer, undefined, () => readStoredBag())

  useEffect(() => {
    writeStoredBag(items)
  }, [items])

  // Another tab changed the bag: follow it, so two open tabs never disagree.
  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key === BAG_STORAGE_KEY) dispatch({ type: 'replace', items: readStoredBag(event.newValue) })
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const api = useMemo<BagApi>(
    () => ({
      items,
      count: countItems(items),
      add: (item) => dispatch({ type: 'add', item }),
      setQty: (variantId, qty) => dispatch({ type: 'setQty', variantId, qty }),
      remove: (variantId) => dispatch({ type: 'remove', variantId }),
      clear: () => dispatch({ type: 'clear' }),
    }),
    [items],
  )

  return <BagContext value={api}>{children}</BagContext>
}
