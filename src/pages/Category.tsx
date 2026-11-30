import { useParams, useSearchParams } from 'react-router'
import { Breadcrumb } from '../components/Breadcrumb'
import { Button } from '../components/Button'
import { FilterBar } from '../components/CategoryFilters'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { ProductGrid } from '../components/ProductGrid'
import { getProducts } from '../lib/api'
import { CATEGORY_INFO, isSubcategoryOf } from '../lib/catalog'
import { shop } from '../lib/shop'
import { useAsync } from '../lib/useAsync'
import { isCategory, isMood } from '../types/product'
import NotFound from './NotFound'

export default function Category() {
  const { category } = useParams()
  const [params, setParams] = useSearchParams()

  // Filters live in the URL (?sub=men&mood=fresh) so a filtered page can be shared or bookmarked.
  // Anything not on the whitelist is ignored instead of breaking the page.
  const validCategory = isCategory(category) ? category : 'perfume'
  const subParam = params.get('sub')
  const sub = isSubcategoryOf(validCategory, subParam) ? subParam : undefined
  const moodParam = params.get('mood')
  const mood = validCategory === 'perfume' && isMood(moodParam) ? moodParam : undefined

  const state = useAsync(
    (signal) => getProducts({ category: validCategory, sub, mood }, signal),
    `${validCategory}|${sub ?? ''}|${mood ?? ''}`,
  )

  if (!isCategory(category)) return <NotFound />
  const info = CATEGORY_INFO[category]
  const filtered = sub !== undefined || mood !== undefined

  return (
    <Container className="flex flex-col gap-10 pt-10 pb-24 md:gap-12 md:pt-14 md:pb-[140px]">
      <title>{`${info.title} — ${shop.name}`}</title>
      <Breadcrumb items={[{ label: 'خانه', to: '/' }, { label: info.title }]} />

      <header className="flex max-w-[640px] flex-col gap-5 pt-4 md:pt-8">
        <h1 className="text-[clamp(48px,6vw,88px)] leading-[1.15] font-extralight">{info.title}</h1>
        <p className="max-w-[520px] text-base leading-[2] text-text-2">{info.intro}</p>
      </header>

      <FilterBar category={category} sub={sub} mood={mood} count={state.data?.length} />

      <ProductGrid
        state={state}
        empty={
          <EmptyState
            title="فعلاً چیزی اینجا نیست."
            body="از ما بپرسید؛ شاید در فروشگاه داشته باشیم یا برایتان سفارش بدهیم."
            action={
              <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
                {filtered && (
                  <Button variant="ghost" onClick={() => setParams(new URLSearchParams(), { preventScrollReset: true })}>
                    برداشتن فیلترها
                  </Button>
                )}
                <Button variant="link" href={shop.instagram.dmUrl}>
                  پرسیدن در دایرکت
                </Button>
              </div>
            }
          />
        }
      />

      <aside className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
        <p className="max-w-[620px] text-[15px] leading-[1.9] text-text-2">
          قیمت هر محصول را در دایرکت اعلام می‌کنیم. چیزی را پیدا نکردید؟ بیشتر از آنچه اینجاست موجودی داریم.
        </p>
        <Button variant="link" href={shop.instagram.dmUrl}>
          در دایرکت بپرسید
        </Button>
      </aside>
    </Container>
  )
}
