import { useState } from 'react'
import { useBag } from '../lib/bagContext'
import { buildOrderMessage } from '../lib/order'
import { isKnown, shop } from '../lib/shop'
import { useSendToDm } from '../lib/useSendToDm'
import { Button } from './Button'
import { CopyFallback } from './CopyFallback'
import { InstagramIcon } from './icons'

const field = 'min-h-12 border border-line-strong bg-surface px-4 text-[15px] text-espresso'

/** The aside on the Bag page: name, city, live message preview, and copy-then-open-DM. */
export function SendPanel() {
  const { items } = useBag()
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const dm = useSendToDm()
  const message = buildOrderMessage(items, name, city)

  return (
    <aside aria-labelledby="send-h" className="flex min-w-0 flex-[1_1_340px] flex-col gap-6 bg-surface p-6 sm:p-9">
      <h2 id="send-h" className="text-[26px] leading-[1.5] font-light sm:text-[30px]">
        سبد را در دایرکت بفرستید
      </h2>
      <ol className="flex list-[persian] flex-col gap-1.5 ps-5 text-sm leading-[1.9] text-text-2">
        <li>با دکمهٔ زیر، متن سفارش کپی می‌شود.</li>
        <li>دایرکت اینستاگرام لاوین باز می‌شود.</li>
        <li>متن را جای‌گذاری کنید و بفرستید؛ قیمت و موجودی را اعلام می‌کنیم.</li>
      </ol>

      <div className="flex flex-col gap-2">
        <label htmlFor="bag-name" className="text-sm">
          نام شما <span className="text-text-3">(اختیاری)</span>
        </label>
        <input
          id="bag-name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => { setName(e.target.value); dm.reset() }}
          className={field}
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="bag-city" className="text-sm">
          شهر <span className="text-text-3">(برای ارسال)</span>
        </label>
        <input
          id="bag-city"
          type="text"
          autoComplete="address-level2"
          value={city}
          onChange={(e) => { setCity(e.target.value); dm.reset() }}
          className={field}
        />
      </div>

      <div className="flex flex-col gap-2.5">
        <span id="message-label" className="text-sm">متن پیام</span>
        <pre
          aria-labelledby="message-label"
          dir="rtl"
          className="border border-line bg-champagne p-4 font-sans text-[13px] leading-[1.9] whitespace-pre-wrap text-text-2"
        >
          {message}
        </pre>
      </div>

      <Button size="lg" onClick={() => void dm.send(message)} className="w-full">
        <InstagramIcon size={18} />
        کپی پیام و ارسال در دایرکت
      </Button>
      <p aria-live="polite" className="min-h-6 text-sm text-cognac">
        {dm.status === 'copied' && 'متن کپی شد — در دایرکت جای‌گذاری کنید و بفرستید.'}
      </p>
      {dm.status === 'failed' && <CopyFallback text={message} />}

      {isKnown(shop.phone) && (
        <Button variant="ghost" href={`tel:${shop.phone}`} className="w-full">
          یا با فروشگاه تماس بگیرید
        </Button>
      )}
    </aside>
  )
}
