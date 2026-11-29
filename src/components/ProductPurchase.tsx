import { useState } from 'react'
import { Link } from 'react-router'
import { useBag } from '../lib/bagContext'
import { formatPrice, toFaDigits } from '../lib/format'
import { buildPriceInquiry } from '../lib/order'
import { useSendToDm } from '../lib/useSendToDm'
import type { ProductDetail } from '../types/product'
import { Button } from './Button'
import { CopyFallback } from './CopyFallback'
import { InstagramIcon } from './icons'
import { QtyStepper } from './QtyStepper'
import { VariantPicker } from './VariantPicker'

type ProductPurchaseProps = {
  product: ProductDetail
}

/** Variant, quantity, "add to bag" and the one-tap price question. */
export function ProductPurchase({ product }: ProductPurchaseProps) {
  const bag = useBag()
  const firstAvailable = product.variants.find((v) => v.inStock) ?? product.variants[0]
  const [variantId, setVariantId] = useState(firstAvailable?.id ?? 0)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState<string | null>(null)
  const inquiry = useSendToDm()

  const variant = product.variants.find((v) => v.id === variantId)
  const canAdd = product.inStock && variant !== undefined && variant.inStock
  const inquiryText = buildPriceInquiry(product)

  function add() {
    if (!variant || !canAdd) return
    bag.add({
      variantId: variant.id,
      productId: product.id,
      slug: product.slug,
      code: product.code,
      brand: product.brand,
      name: product.name,
      variantLabel: variant.label,
      imageUrl: product.image?.url ?? null,
      qty,
    })
    setAdded(`${variant.label} × ${toFaDigits(qty)}`)
  }

  return (
    <div className="flex flex-col gap-8">
      {product.variants.length > 0 && (
        <VariantPicker
          variants={product.variants}
          selectedId={variantId}
          onSelect={(id) => {
            setVariantId(id)
            setAdded(null)
          }}
        />
      )}

      <div className="flex flex-wrap items-stretch gap-3">
        <QtyStepper
          value={qty}
          onChange={(n) => {
            setQty(n)
            setAdded(null)
          }}
          label={`تعداد ${product.name}`}
          size="lg"
        />
        <Button size="lg" onClick={add} disabled={!canAdd} className="flex-[1_1_160px]">
          {canAdd ? 'افزودن به سبد' : 'فعلاً ناموجود'}
        </Button>
      </div>

      <div aria-live="polite">
        {added && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[22px] border border-line bg-surface px-[22px] py-4">
            <span className="text-[15px]">به سبد اضافه شد — {added}</span>
            <Link to="/bag" className="inline-flex min-h-11 items-center text-[15px] underline underline-offset-[6px] hover:text-cognac">
              دیدن سبد و ارسال ←
            </Link>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4 border-t border-line pt-5">
        <p className="text-sm leading-[2] text-text-2">
          <span className="font-medium text-espresso">قیمت: {formatPrice(variant?.price ?? null)}.</span> با کد{' '}
          <bdi dir="ltr" className="font-medium text-espresso">{product.code}</bdi> در دایرکت بپرسید؛ موجودی و قیمت
          را شخصاً تأیید می‌کنیم. در این سایت پرداختی انجام نمی‌شود.{' '}
          <Link to="/ordering" className="underline underline-offset-[5px] hover:text-cognac">
            شیوهٔ سفارش
          </Link>
        </p>
        <Button variant="ghost" onClick={() => void inquiry.send(inquiryText)}>
          <InstagramIcon size={18} />
          استعلام قیمت در اینستاگرام
        </Button>
        <p aria-live="polite" className="min-h-6 text-sm text-cognac">
          {inquiry.status === 'copied' && 'متن کپی شد — در دایرکت بچسبانید و بفرستید.'}
        </p>
        {inquiry.status === 'failed' && <CopyFallback text={inquiryText} />}
      </div>
    </div>
  )
}
