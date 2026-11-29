import { Link } from 'react-router'
import { productMeta } from '../lib/catalog'
import { formatPrice } from '../lib/format'
import type { ProductListItem } from '../types/product'
import { ArrowUpRightIcon } from './icons'
import { Img } from './Img'
import { Skeleton } from './Skeleton'

type ProductCardProps = {
  product: ProductListItem
  priority?: boolean
}

/**
 * 4:5 image with the text underneath. (The design file lays the text over the image; with real bottles
 * filling the frame that text covers the product, so it moves below — the photo stays untouched.)
 */
export function ProductCard({ product, priority = false }: ProductCardProps) {
  return (
    <Link to={`/product/${product.slug}`} className="group flex flex-col gap-3.5 text-espresso md:gap-4">
      <div className="relative">
        <Img
          src={product.image?.url ?? null}
          alt={product.image?.alt ?? ''}
          ratio="4/5"
          priority={priority}
          zoomOnHover
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
        />
        <span
          aria-hidden="true"
          className="absolute end-3.5 top-3.5 hidden size-11 items-center justify-center rounded-full border border-line-strong bg-[rgba(251,243,230,0.75)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:flex"
        >
          <ArrowUpRightIcon size={18} />
        </span>
        {!product.inStock && (
          <span className="absolute start-3.5 top-3.5 inline-flex min-h-[30px] items-center bg-espresso px-3 text-xs font-medium text-champagne">
            ناموجود
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <span className="truncate text-xs text-text-3">{productMeta(product)}</span>
        <span className="text-[15px] leading-[1.5] font-medium transition-colors duration-300 group-hover:text-cognac md:text-[17px]">
          <bdi>{product.name}</bdi>
        </span>
        <span className="text-xs text-cognac md:text-[13px]">{formatPrice(product.fromPrice)}</span>
      </div>
    </Link>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col gap-3.5 md:gap-4">
      <Skeleton className="aspect-[4/5]" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-1/4" />
      </div>
    </div>
  )
}
