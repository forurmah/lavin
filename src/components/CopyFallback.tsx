import { useEffect, useRef } from 'react'
import { shop } from '../lib/shop'
import { Button } from './Button'

type CopyFallbackProps = {
  text: string
}

/**
 * Shown when automatic copying failed: the text, already selected so "Copy" is one tap away,
 * and a link to open the DM afterwards.
 */
export function CopyFallback({ text }: CopyFallbackProps) {
  const boxRef = useRef<HTMLPreElement>(null)

  useEffect(() => {
    const box = boxRef.current
    const selection = window.getSelection()
    if (!box || !selection) return
    const range = document.createRange()
    range.selectNodeContents(box)
    selection.removeAllRanges()
    selection.addRange(range)
  }, [text])

  return (
    <div className="flex flex-col gap-3 border border-line bg-surface p-4">
      <p className="text-sm leading-[1.9] text-cognac">
        کپی خودکار انجام نشد. این متن را نگه دارید و کپی کنید، بعد دایرکت را باز کنید و بچسبانید.
      </p>
      <pre
        ref={boxRef}
        dir="rtl"
        className="font-sans text-[13px] leading-[1.9] whitespace-pre-wrap text-text-2 select-all"
      >
        {text}
      </pre>
      <Button variant="link" href={shop.instagram.dmUrl} className="self-start">
        باز کردن دایرکت لاوین ←
      </Button>
    </div>
  )
}
