import { Link, NavLink } from 'react-router'
import { toFaDigits } from '../lib/format'
import { mainNav } from '../lib/nav'
import { shop } from '../lib/shop'
import { BagIcon, ChatIcon, PinIcon } from './icons'
import { Lotus } from './Lotus'
import { MobileMenu } from './MobileMenu'

type HeaderProps = {
  bagCount: number
}

const wide = 'mx-auto max-w-[1360px] px-[clamp(20px,4vw,56px)]'
const iconLink = 'inline-flex size-11 items-center justify-center transition-colors duration-300 hover:text-cognac'

/**
 * The "luxe" header from docs/design/Header.dc.html.
 * Phones get one quiet row (menu · wordmark · bag); the menu, pin and chat live in the MobileMenu sheet.
 */
export function Header({ bagCount }: HeaderProps) {
  const count = toFaDigits(bagCount)

  return (
    <header className="bg-champagne text-espresso">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-2 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:bg-champagne focus:px-4 focus:text-sm"
      >
        رفتن به محتوا
      </a>

      <div className="on-dark bg-espresso text-image">
        <div className={`${wide} flex min-h-11 items-center justify-center gap-6 text-[11px] font-light tracking-[0.02em] sm:justify-between sm:text-xs`}>
          <p className="hidden sm:block">{shop.tagline} · ارسال به سراسر ایران</p>
          <a
            href={shop.instagram.dmUrl}
            className="inline-flex min-h-11 items-center text-brass transition-colors duration-300 hover:text-image"
          >
            مشاورهٔ رایگان انتخاب عطر در دایرکت ←
          </a>
        </div>
      </div>

      <div className="border-b border-line sm:border-b-0">
        <div className={`${wide} grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 py-2.5 sm:gap-4 sm:pt-6 sm:pb-5 md:pt-7`}>
          <div className="-ms-2.5 justify-self-start sm:ms-0">
            <div className="sm:hidden">
              <MobileMenu />
            </div>
            <Link
              to="/contact"
              className="hidden min-h-11 min-w-11 items-center justify-center gap-2.5 text-[15px] transition-colors duration-300 hover:text-cognac sm:inline-flex"
              aria-label="فروشگاه در رشت"
            >
              <PinIcon size={24} />
              <span className="hidden md:inline">فروشگاه در رشت</span>
            </Link>
          </div>

          <Link to="/" aria-label={`${shop.name} — صفحهٔ اصلی`} className="flex flex-col items-center gap-1 sm:gap-2">
            <span className="hidden sm:block">
              <Lotus size={32} className="mb-1 text-brass md:size-9!" />
            </span>
            <span className="text-[22px] leading-none font-extralight tracking-[0.04em] sm:text-[clamp(28px,3.4vw,42px)]">
              {shop.nameShort}
            </span>
            <span className="flex items-center gap-3" aria-hidden="true">
              <span className="hidden h-px w-7 bg-brass sm:block" />
              <span dir="ltr" className="ps-[0.45em] text-[9px] tracking-[0.45em] text-text-3 sm:ps-[0.5em] sm:text-[10px] sm:tracking-[0.5em]">
                {shop.nameLatin}
              </span>
              <span className="hidden h-px w-7 bg-brass sm:block" />
            </span>
          </Link>

          <div className="-me-1 flex items-center justify-self-end sm:me-0 sm:gap-2">
            <a href={shop.instagram.dmUrl} aria-label="پیام در دایرکت اینستاگرام" className={`${iconLink} max-sm:hidden`}>
              <ChatIcon size={24} />
            </a>
            <Link
              to="/bag"
              aria-label={`سبد خرید، ${count} کالا`}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 px-1 transition-colors duration-300 hover:text-cognac sm:gap-2"
            >
              <BagIcon size={22} className="sm:size-6" />
              <span className={`text-[13px] font-light tabular-nums sm:inline-flex ${bagCount === 0 ? 'max-sm:hidden' : ''} sm:h-[26px] sm:min-w-[26px] sm:items-center sm:justify-center sm:rounded-full sm:border sm:border-brass sm:px-1.5 sm:font-medium`}>
                {count}
              </span>
            </Link>
          </div>
        </div>
      </div>

      <nav aria-label="منوی اصلی" className="hidden border-y border-line sm:block">
        <ul className={`${wide} flex justify-center gap-x-[clamp(20px,3vw,44px)]`}>
          {mainNav.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                title={item.title}
                className={({ isActive }) =>
                  `-mb-px inline-flex min-h-[52px] items-center border-b text-[15px] tracking-[0.02em] whitespace-nowrap transition-colors duration-300 hover:text-cognac md:text-base ${
                    isActive ? 'border-cognac font-medium text-cognac' : 'border-transparent font-light'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
