import { Link, NavLink } from 'react-router'
import { toFaDigits } from '../lib/format'
import { shop } from '../lib/shop'
import { BagIcon, ChatIcon, PinIcon } from './icons'
import { Lotus } from './Lotus'

type HeaderProps = {
  bagCount: number
}

const nav = [
  { to: '/shop/perfume', label: 'عطرها', title: 'خرید عطر و ادکلن' },
  { to: '/shop/makeup', label: 'آرایشی', title: 'لوازم آرایشی' },
  { to: '/shop/accessory', label: 'اکسسوری', title: 'اکسسوری و مراقبت بدن' },
  { to: '/ordering', label: 'شیوهٔ سفارش', title: 'راهنمای سفارش از لاوین' },
  { to: '/about', label: 'فروشگاه', title: 'دربارهٔ گالری لاوین در رشت' },
  { to: '/contact', label: 'تماس', title: 'تماس با لاوین گالری' },
]

const wide = 'mx-auto max-w-[1360px] px-[clamp(20px,4vw,56px)]'
const iconLink = 'inline-flex size-11 items-center justify-center transition-colors duration-300 hover:text-cognac'

/** The "luxe" header from docs/design/Header.dc.html. */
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
        <div className={`${wide} flex min-h-11 items-center justify-center gap-6 text-xs font-light tracking-[0.02em] sm:justify-between`}>
          <p className="hidden sm:block">{shop.tagline} · ارسال به سراسر ایران</p>
          <a
            href={shop.instagram.dmUrl}
            className="inline-flex min-h-11 items-center text-brass transition-colors duration-300 hover:text-image"
          >
            مشاورهٔ رایگان انتخاب عطر در دایرکت ←
          </a>
        </div>
      </div>

      <div className={`${wide} grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 pt-6 pb-5 md:pt-7`}>
        <Link
          to="/contact"
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2.5 justify-self-start text-[15px] transition-colors duration-300 hover:text-cognac"
          aria-label="فروشگاه در رشت"
        >
          <PinIcon size={24} />
          <span className="hidden md:inline">فروشگاه در رشت</span>
        </Link>

        <Link to="/" aria-label={`${shop.name} — صفحهٔ اصلی`} className="flex flex-col items-center gap-2">
          <Lotus size={32} className="mb-1 text-brass md:size-9!" />
          <span className="text-[clamp(28px,3.4vw,42px)] leading-none font-extralight tracking-[0.04em]">
            {shop.nameShort}
          </span>
          <span className="flex items-center gap-3" aria-hidden="true">
            <span className="h-px w-7 bg-brass" />
            <span dir="ltr" className="ps-[0.5em] text-[10px] tracking-[0.5em] text-text-3">
              {shop.nameLatin}
            </span>
            <span className="h-px w-7 bg-brass" />
          </span>
        </Link>

        <div className="flex items-center gap-0 justify-self-end sm:gap-2">
          <a href={shop.instagram.dmUrl} aria-label="پیام در دایرکت اینستاگرام" className={iconLink}>
            <ChatIcon size={24} />
          </a>
          <Link
            to="/bag"
            aria-label={`سبد خرید، ${count} کالا`}
            className="inline-flex min-h-11 items-center gap-2 px-1 text-[15px] transition-colors duration-300 hover:text-cognac"
          >
            <BagIcon size={24} />
            <span className="inline-flex h-[26px] min-w-[26px] items-center justify-center rounded-full border border-brass px-1.5 text-[13px] font-medium">
              {count}
            </span>
          </Link>
        </div>
      </div>

      <nav aria-label="منوی اصلی" className="border-y border-line">
        {/* Phones: two even rows of three, so nothing runs off the screen. Wider screens: one centred row. */}
        <ul className={`${wide} grid grid-cols-3 py-1 sm:flex sm:justify-center sm:gap-x-[clamp(20px,3vw,44px)] sm:py-0`}>
          {nav.map((item) => (
            <li key={item.to} className="flex justify-center">
              <NavLink
                to={item.to}
                title={item.title}
                className={({ isActive }) =>
                  `inline-flex min-h-11 min-w-11 items-center justify-center border-b text-sm tracking-[0.02em] whitespace-nowrap transition-colors duration-300 hover:text-cognac sm:-mb-px sm:min-h-[52px] sm:text-[15px] md:text-base ${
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
