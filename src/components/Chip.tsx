import type { ReactNode } from 'react'

type ChipProps = {
  pressed: boolean
  onClick: () => void
  children: ReactNode
}

/** A filter toggle. `aria-pressed` tells screen readers whether it is on. */
export function Chip({ pressed, onClick, children }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center gap-2 border px-5 text-sm transition-colors duration-300 ${
        pressed ? 'border-espresso bg-espresso text-champagne' : 'border-line-strong hover:border-espresso'
      }`}
    >
      {children}
    </button>
  )
}
