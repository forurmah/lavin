import type { ReactNode } from 'react'
import type { AsyncState } from '../lib/useAsync'
import type { ProductListItem } from '../types/product'
import { ErrorState } from './ErrorState'
import { ProductCard, ProductCardSkeleton } from './ProductCard'
import { Reveal } from './Reveal'

type ProductGridProps = {
  state: AsyncState<ProductListItem[]>
  empty: ReactNode
  skeletons?: number
  /** Cards to load eagerly because they are likely above the fold. */
  priorityCount?: number
  /** Desktop columns: 4 for shop pages, 3 for a short row of six. */
  columns?: 3 | 4
}

/** A product list with all four states designed: loading, error, empty, data. */
export function ProductGrid({ state, empty, skeletons = 8, priorityCount = 2, columns = 4 }: ProductGridProps) {
  const grid = `grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-14 ${columns === 4 ? 'lg:grid-cols-4' : ''}`
  if (state.loading) {
    return (
      <div className={grid} aria-busy="true" aria-label="در حال بارگذاری محصولات">
        {Array.from({ length: skeletons }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (state.error) return <ErrorState onRetry={state.retry} title="محصولات بارگذاری نشد." />

  const products = state.data ?? []
  if (products.length === 0) return <>{empty}</>

  return (
    <ul className={grid}>
      {products.map((product, i) => (
        <li key={product.id}>
          <Reveal delay={(i % 4) * 0.08}>
            <ProductCard product={product} priority={i < priorityCount} />
          </Reveal>
        </li>
      ))}
    </ul>
  )
}
