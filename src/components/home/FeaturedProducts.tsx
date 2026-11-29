import { getProducts } from '../../lib/api'
import { useAsync } from '../../lib/useAsync'
import { Button } from '../Button'
import { Container } from '../Container'
import { EmptyState } from '../EmptyState'
import { ProductGrid } from '../ProductGrid'

/** Six products the owner marks as `featured` in the database. */
export function FeaturedProducts() {
  const state = useAsync((signal) => getProducts({ featured: true, limit: 6 }, signal), 'featured')

  return (
    <section aria-labelledby="featured-h" className="py-20 md:py-[120px]">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="featured-h" className="text-[clamp(30px,3.4vw,46px)] leading-[1.5] font-light">
            منتخب <span className="font-semibold">لاوین</span>
          </h2>
          <Button variant="link" to="/shop/perfume">
            همهٔ عطرها ←
          </Button>
        </div>
        <ProductGrid
          state={state}
          columns={3}
          skeletons={6}
          priorityCount={0}
          empty={<EmptyState title="به‌زودی منتخب‌های این فصل را اینجا می‌گذاریم." />}
        />
      </Container>
    </section>
  )
}
