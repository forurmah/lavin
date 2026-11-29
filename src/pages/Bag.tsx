import { BagLine } from '../components/BagLine'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { SendPanel } from '../components/SendPanel'
import { useBag } from '../lib/bagContext'
import { toFaDigits } from '../lib/format'
import { shop } from '../lib/shop'

export default function Bag() {
  const { items, count } = useBag()

  return (
    <Container className="flex flex-col gap-12 pt-14 pb-24 md:pt-16 md:pb-[140px]">
      <title>{`سبد شما — ${shop.name}`}</title>
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-7">
        <h1 className="text-[clamp(44px,5vw,68px)] leading-[1.3] font-extralight">سبد شما</h1>
        <p className="text-[15px] text-text-3">{count === 0 ? 'بدون کالا' : `${toFaDigits(count)} کالا`}</p>
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="سبد شما خالی است."
          body="چند چیزی که دوست دارید اضافه کنید و فهرست را در دایرکت برای ما بفرستید. هیچ پرداختی آنلاین انجام نمی‌شود."
          action={<Button to="/shop/perfume">دیدن عطرها</Button>}
        />
      ) : (
        <div className="flex flex-wrap items-start gap-[clamp(40px,6vw,96px)]">
          <ul className="flex min-w-0 flex-[999_1_560px] flex-col">
            {items.map((item) => (
              <BagLine key={item.variantId} item={item} />
            ))}
          </ul>
          <SendPanel />
        </div>
      )}
    </Container>
  )
}
