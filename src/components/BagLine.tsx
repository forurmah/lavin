import { Link } from 'react-router'
import { useBag } from '../lib/bagContext'
import type { BagItem } from '../types/bag'
import { Img } from './Img'
import { QtyStepper } from './QtyStepper'

type BagLineProps = {
  item: BagItem
}

export function BagLine({ item }: BagLineProps) {
  const bag = useBag()

  return (
    <li className="grid grid-cols-[96px_minmax(0,1fr)] gap-5 border-b border-line py-7 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-6">
      <Link to={`/product/${item.slug}`} tabIndex={-1} aria-hidden="true">
        <Img src={item.imageUrl} alt="" ratio="4/5" sizes="112px" />
      </Link>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs text-text-3">
            {item.brand} · <bdi dir="ltr">{item.code}</bdi>
          </span>
          <Link to={`/product/${item.slug}`} className="inline-flex min-h-11 items-center text-[19px] leading-[1.5] hover:text-cognac sm:text-[21px]">
            <bdi>{item.name}</bdi>
          </Link>
          <span className="text-sm text-text-2">{item.variantLabel}</span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <QtyStepper
            value={item.qty}
            onChange={(qty) => bag.setQty(item.variantId, qty)}
            label={`تعداد ${item.name}`}
          />
          <button
            type="button"
            onClick={() => bag.remove(item.variantId)}
            aria-label={`حذف ${item.name} از سبد`}
            className="min-h-11 min-w-11 text-sm text-text-2 underline underline-offset-[6px] transition-colors duration-300 hover:text-cognac"
          >
            حذف
          </button>
        </div>
      </div>
    </li>
  )
}
