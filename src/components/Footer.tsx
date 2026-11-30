import { Link } from 'react-router'
import { toFaDigits } from '../lib/format'
import { isKnown, shop } from '../lib/shop'

const linkClass =
  'inline-flex min-h-11 min-w-11 items-center justify-center text-sm text-champagne transition-colors duration-300 hover:text-brass'

/** Footer from docs/design/Footer.dc.html. Unknown facts (phone, hours) are hidden, not shown as brackets. */
export function Footer() {
  return (
    <footer className="on-dark bg-footer px-[clamp(20px,5vw,80px)] pt-[88px] pb-10 text-champagne">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-10 text-center">
        <span className="text-[clamp(56px,9vw,120px)] leading-none font-extralight text-brass">{shop.nameShort}</span>
        <p className="max-w-[520px] text-[15px] leading-[2] text-image/90">
          {shop.name} — {shop.tagline}، لوازم آرایشی و اکسسوری زیبایی. {shop.address}.
        </p>

        <nav aria-label="پیوندهای پانویس">
          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-1">
            <li><Link to="/shop/perfume" className={linkClass}>عطرها</Link></li>
            <li><Link to="/ordering" className={linkClass}>شیوهٔ سفارش</Link></li>
            <li><Link to="/about" className={linkClass}>فروشگاه</Link></li>
            <li><a href={shop.instagram.dmUrl} className={linkClass}>دایرکت اینستاگرام</a></li>
            <li><a href={shop.telegram} className={linkClass}>تلگرام</a></li>
            {isKnown(shop.phone) && (
              <li>
                <a href={`tel:${shop.phone}`} className={linkClass}>{toFaDigits(shop.phone)}</a>
              </li>
            )}
          </ul>
        </nav>

        <div className="flex w-full flex-wrap justify-center gap-3 border-t border-champagne/15 pt-[22px] text-xs text-image/80 sm:justify-between">
          <span>
            © {shop.name}، رشت{isKnown(shop.hours) && ` · ${toFaDigits(shop.hours)}`}
          </span>
          <span>پرداخت آنلاین نداریم — هر سفارش را فروشگاه شخصاً تأیید می‌کند.</span>
        </div>
      </div>
    </footer>
  )
}
