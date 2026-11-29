import { shop } from '../lib/shop'
import { Button } from './Button'

type ErrorStateProps = {
  onRetry: () => void
  title?: string
}

export function ErrorState({ onRetry, title = 'این بخش بارگذاری نشد.' }: ErrorStateProps) {
  return (
    <div role="alert" className="flex flex-col items-center gap-4 py-16 text-center">
      <p className="text-[28px] leading-[1.6] font-light">{title}</p>
      <p className="max-w-[440px] text-[15px] leading-[1.9] text-text-2">
        اتصال اینترنت را بررسی کنید و دوباره امتحان کنید. اگر درست نشد، در دایرکت بپرسید.
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
        <Button variant="ghost" onClick={onRetry}>
          تلاش دوباره
        </Button>
        <Button variant="link" href={shop.instagram.dmUrl}>
          پرسیدن در دایرکت
        </Button>
      </div>
    </div>
  )
}
