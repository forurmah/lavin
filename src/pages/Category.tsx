import { useParams, useSearchParams } from 'react-router'
import { Breadcrumb } from '../components/Breadcrumb'
import { Button } from '../components/Button'
import { DepartmentTabs, SubcategoryChips } from '../components/CategoryFilters'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { ProductGrid } from '../components/ProductGrid'
import { getProducts } from '../lib/api'
import { CATEGORY_INFO, isSubcategoryOf } from '../lib/catalog'
import { toFaDigits } from '../lib/format'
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

  function setFilter(key: 'sub' | 'mood', value: string | undefined) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { preventScrollReset: true })
  }

  return (
    <Container className="flex flex-col gap-10 pt-10 pb-24 md:gap-12 md:pt-14 md:pb-[140px]">
      <title>{`${info.title} — ${shop.name}`}</title>
      <Breadcrumb items={[{ label: 'خانه', to: '/' }, { label: info.title }]} />

      <div className="grid items-end gap-x-16 gap-y-6 md:grid-cols-2">
        <h1 className="text-[clamp(48px,5.6vw,80px)] leading-[1.2] font-extralight">{info.title}</h1>
        <p className="max-w-[460px] text-base leading-[2] text-text-2">{info.intro}</p>
      </div>

      <DepartmentTabs active={category} />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <SubcategoryChips
          category={category}
          active={sub}
          mood={mood}
          onSub={(value) => setFilter('sub', value)}
          onClearMood={() => setFilter('mood', undefined)}
        />
        <p aria-live="polite" className="text-sm text-text-3">
          {state.data ? `${toFaDigits(state.data.length)} محصول` : ''}
        </p>
      </div>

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
