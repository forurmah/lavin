import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { ArrowIcon, PinIcon } from '../components/icons'
import { toFaDigits } from '../lib/format'
import { isKnown, shop } from '../lib/shop'

type Row = { label: string; value: string; href: string; ltr?: boolean }

const rows: Row[] = [
  { label: 'دایرکت اینستاگرام', value: shop.instagram.handle, href: shop.instagram.dmUrl, ltr: true },
  ...(isKnown(shop.phone) ? [{ label: 'تلفن', value: toFaDigits(shop.phone), href: `tel:${shop.phone}` }] : []),
  { label: 'تلگرام', value: 't.me/Lavin_Gallry', href: shop.telegram, ltr: true },
]

export default function Contact() {
  return (
    <Container className="grid items-start gap-x-[clamp(40px,6vw,96px)] gap-y-16 py-16 md:grid-cols-2 md:pt-24 md:pb-[140px]">
      <title>{`تماس — ${shop.name}`}</title>
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-6">
          <p className="text-sm text-cognac">تماس</p>
          <h1 className="text-[clamp(40px,5.6vw,80px)] leading-[1.3] font-extralight">با فروشگاه حرف بزنید.</h1>
          <p className="max-w-[460px] text-[17px] leading-[2] text-text-2">
            سؤال دارید، دنبال عطر خاصی هستید یا سفارشی برای تأیید دارید؛ در دایرکت پیام بدهید یا سر بزنید.
          </p>
        </div>

        <ul className="flex flex-col border-t border-line">
          {rows.map((row) => (
            <li key={row.label}>
              <a
                href={row.href}
                className="grid min-h-[76px] grid-cols-[minmax(0,130px)_minmax(0,1fr)_auto] items-center gap-4 border-b border-line px-2 transition-colors duration-300 hover:bg-surface sm:grid-cols-[150px_minmax(0,1fr)_auto]"
              >
                <span className="text-sm text-text-3">{row.label}</span>
                <span className="truncate text-[17px]">{row.ltr ? <bdi dir="ltr">{row.value}</bdi> : row.value}</span>
                <ArrowIcon size={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-7">
        {/* Calm address card until the owner sends the exact map pin */}
        <div className="flex aspect-square flex-col items-center justify-center gap-6 bg-surface p-8 text-center">
          <PinIcon size={40} className="text-cognac" />
          <p className="max-w-[320px] text-[22px] leading-[1.8] font-light">{shop.address}</p>
        </div>
        {isKnown(shop.hours) && (
          <dl className="grid grid-cols-[110px_minmax(0,1fr)] gap-x-6 text-[15px] leading-[2]">
            <dt className="text-sm text-text-3">ساعت کاری</dt>
            <dd>{toFaDigits(shop.hours)}</dd>
          </dl>
        )}
        <Button variant="link" href={shop.mapUrl} className="self-start">
          باز کردن در نقشه
        </Button>
      </div>
    </Container>
  )
}
