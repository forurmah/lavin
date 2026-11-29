import { useParams } from 'react-router'
import { Breadcrumb } from '../components/Breadcrumb'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { ErrorState } from '../components/ErrorState'
import { ImageGallery } from '../components/ImageGallery'
import { ProductDetails } from '../components/ProductDetails'
import { ProductPurchase } from '../components/ProductPurchase'
import { Skeleton } from '../components/Skeleton'
import { getProduct } from '../lib/api'
import { CATEGORY_INFO, subcategoryLabel } from '../lib/catalog'
import { shop } from '../lib/shop'
import { useAsync } from '../lib/useAsync'
import type { ProductDetail } from '../types/product'
import NotFound from './NotFound'

const layout = 'grid items-start gap-[clamp(40px,6vw,96px)] md:grid-cols-2'

export default function Product() {
  const { slug = '' } = useParams()
  const state = useAsync((signal) => getProduct(slug, signal), slug)

  if (state.loading) return <ProductSkeleton />
  if (state.error) {
    return (
      <Container className="py-24">
        <ErrorState onRetry={state.retry} title="این محصول بارگذاری نشد." />
      </Container>
    )
  }
  if (!state.data) return <NotFound />
  return <ProductView product={state.data} />
}

function ProductView({ product }: { product: ProductDetail }) {
  const dept = CATEGORY_INFO[product.category]
  const sub = subcategoryLabel(product.category, product.subcategory)

  return (
    <Container className="flex flex-col gap-10 pt-8 pb-24 md:pt-12 md:pb-[140px]">
      <title>{`${product.name} — ${shop.name}`}</title>
      <Breadcrumb
        items={[{ label: 'خانه', to: '/' }, { label: dept.title, to: `/shop/${product.category}` }, { label: product.name }]}
      />

      <div className={layout}>
        <ImageGallery images={product.images} name={product.name} />

        <div className="flex flex-col gap-8 md:sticky md:top-6">
          <div className="flex flex-col gap-2.5">
            <p className="text-sm text-text-3">{product.brand}</p>
            <h1 className="text-[clamp(34px,4vw,54px)] leading-[1.3] font-light">
              <bdi>{product.name}</bdi>
            </h1>
            <p className="text-[15px] text-text-2">
              <span>کد </span>
              <bdi dir="ltr">{product.code}</bdi>
              {sub && <span> · {sub}</span>}
            </p>
          </div>

          {product.description && <p className="max-w-[520px] text-base leading-[2] text-text-2">{product.description}</p>}

          {/* key: a different product starts with fresh choices (variant, quantity) */}
          <ProductPurchase key={product.id} product={product} />
          <ProductDetails product={product} />

          <Button variant="link" href={shop.instagram.dmUrl} className="self-start">
            سؤالی دربارهٔ این محصول دارید؟ دایرکت بدهید
          </Button>
        </div>
      </div>
    </Container>
  )
}

function ProductSkeleton() {
  return (
    <Container className="pt-8 pb-24 md:pt-12" >
      <div aria-busy="true" aria-label="در حال بارگذاری محصول" className="flex flex-col gap-10">
        <Skeleton className="h-4 w-56" />
        <div className={layout}>
          <Skeleton className="aspect-[4/5]" />
          <div className="flex flex-col gap-4">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-4 w-40" />
            <Skeleton className="mt-6 h-24 w-full" />
            <Skeleton className="mt-6 h-14 w-full" />
          </div>
        </div>
      </div>
    </Container>
  )
}
