import { useRef, useState } from 'react'
import { NavLink } from 'react-router'
import { mainNav } from '../lib/nav'
import { shop } from '../lib/shop'
import { ArrowIcon, CloseIcon, MenuIcon } from './icons'
import { Lotus } from './Lotus'

/**
 * Phone menu: a button that opens a full-screen sheet.
 * The native <dialog> (showModal) gives focus trapping, Escape to close, an inert page behind it,
 * and focus back on the button when it closes.
 */
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  const show = () => {
    dialog.current?.showModal()
    setOpen(true)
  }
  const close = () => dialog.current?.close()

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-label="منو"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="inline-flex size-11 items-center justify-center transition-colors duration-300 hover:text-cognac"
      >
        <MenuIcon size={22} />
      </button>

      <dialog
        id="mobile-menu"
        ref={dialog}
        aria-label="منو"
        onClose={() => setOpen(false)}
        className="menu-sheet m-0 h-dvh max-h-none w-full max-w-none border-0 bg-champagne p-0 text-espresso"
      >
        <div className="flex min-h-full flex-col px-5">
          <div className="flex h-16 items-center justify-between">
            <button
              type="button"
              onClick={close}
              aria-label="بستن منو"
              className="-ms-2.5 inline-flex size-11 items-center justify-center transition-colors duration-300 hover:text-cognac"
            >
              <CloseIcon size={22} />
            </button>
            <Lotus size={22} className="text-brass" />
          </div>

          <nav aria-label="منوی اصلی" className="mt-6">
            <ul className="border-t border-line">
              {mainNav.map((item) => (
                <li key={item.to} className="border-b border-line">
                  <NavLink
                    to={item.to}
                    onClick={close}
                    className={({ isActive }) =>
                      `flex min-h-16 items-center text-2xl font-extralight transition-colors duration-300 hover:text-cognac ${
                        isActive ? 'text-cognac' : ''
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto flex flex-col gap-3 pt-12 pb-10 text-sm leading-[2] font-light text-text-2">
            <a
              href={shop.instagram.dmUrl}
              className="inline-flex min-h-11 items-center gap-2 self-start text-espresso underline decoration-line-strong underline-offset-8 transition-colors duration-300 hover:text-cognac"
            >
              پیام در دایرکت اینستاگرام
              <ArrowIcon size={16} />
            </a>
            <p className="text-text-3">{shop.address}</p>
          </div>
        </div>
      </dialog>
    </>
  )
}
