import { useId, useState } from 'react'
import { copyText } from '../lib/clipboard'
import { shop } from '../lib/shop'
import { Button } from './Button'

type CopyFallbackProps = {
  text: string
}

/**
 * Shown when automatic copying failed.
 * - «کپی دوباره» is a fresh tap, so the browser often allows the copy this time.
 * - The text sits in a read-only <textarea>: on iPhone a long-press there offers
 *   "Select All → Copy" for the whole message (a long-press on plain text selects one word).
 * The DM link stays a separate tap, so the customer only leaves once the text is copied.
 */
export function CopyFallback({ text }: CopyFallbackProps) {
  const [copied, setCopied] = useState(false)
  const id = useId()

  function retry() {
    void copyText(text).then(setCopied)
  }

  return (
    <div className="flex flex-col gap-3 border border-line bg-surface p-4">
      <p className="text-sm leading-[1.9] text-cognac" role="status">
        {copied
          ? 'متن کپی شد. حالا دایرکت را باز کنید و بچسبانید.'
          : 'کپی خودکار انجام نشد. دوباره کپی کنید، یا روی متن نگه دارید و «انتخاب همه» و «کپی» را بزنید.'}
      </p>
      <label className="sr-only" htmlFor={id}>متن پیام برای کپی</label>
      <textarea
        id={id}
        readOnly
        dir="rtl"
        value={text}
        rows={Math.min(text.split('\n').length + 1, 12)}
        onFocus={(e) => e.currentTarget.select()}
        className="w-full resize-none border border-line-strong bg-champagne p-3 font-sans text-base leading-[1.9] text-text-2"
      />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <Button variant="ghost" onClick={retry}>
          {copied ? 'کپی شد' : 'کپی دوباره'}
        </Button>
        <Button variant="link" href={shop.instagram.dmUrl}>
          باز کردن دایرکت لاوین ←
        </Button>
      </div>
    </div>
  )
}
