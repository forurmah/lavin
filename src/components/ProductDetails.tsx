import type { ProductDetail } from '../types/product'
import { Accordion } from './Accordion'

type ProductDetailsProps = {
  product: ProductDetail
}

function Notes({ notes }: { notes: ProductDetail['notes'] }) {
  const { top, mid, base } = notes
  if (!top && !mid && !base) {
    return <p>نت‌های این عطر به‌زودی اضافه می‌شود. تا آن موقع در دایرکت بپرسید؛ با کمال میل توضیح می‌دهیم.</p>
  }
  // The owner sent some notes as one list (stored in notes_top); show it as one list.
  if (top && !mid && !base) return <p>{top}</p>
  return (
    <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1">
      {top && (<><dt className="text-text-3">نت آغازین</dt><dd>{top}</dd></>)}
      {mid && (<><dt className="text-text-3">نت میانی</dt><dd>{mid}</dd></>)}
      {base && (<><dt className="text-text-3">نت پایه</dt><dd>{base}</dd></>)}
    </dl>
  )
}

/** The three accordions under the purchase area. */
export function ProductDetails({ product }: ProductDetailsProps) {
  return (
    <div className="flex flex-col border-t border-line">
      {product.category === 'perfume' && (
        <Accordion title="نت‌ها">
          <Notes notes={product.notes} />
        </Accordion>
      )}
      {product.category === 'makeup' && (
        <Accordion title="راهنمای انتخاب رنگ">
          <p>رنگتان را نمی‌دانید؟ عکسی در نور روز در دایرکت بفرستید، یا به فروشگاه بیایید تا روی پوست امتحان کنیم.</p>
        </Accordion>
      )}
      <Accordion title="اصالت کالا">
        <p>
          لاوین ادکلن اورجینال و شرکتی می‌فروشد و پیش از خرید، نوع هر محصول را شفاف در دایرکت به شما می‌گوید.
        </p>
      </Accordion>
      <Accordion title="ارسال و بسته‌بندی هدیه">
        <p>
          به سراسر ایران ارسال می‌کنیم. هزینه و زمان ارسال همراه تأیید سفارش در دایرکت اعلام می‌شود. برای مناسبت‌های
          خاص، بسته‌بندی هدیهٔ سفارشی هم داریم؛ کافی است در پیام بگویید.
        </p>
      </Accordion>
    </div>
  )
}
