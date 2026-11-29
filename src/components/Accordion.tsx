import type { ReactNode } from 'react'

type AccordionProps = {
  title: string
  children: ReactNode
  size?: 'md' | 'lg'
}

/**
 * Native <details>/<summary>: keyboard and screen-reader support for free, works without JavaScript.
 * The "+" turns into "×" when open. Wrap several in a container with a top border.
 */
export function Accordion({ title, children, size = 'md' }: AccordionProps) {
  const large = size === 'lg'
  return (
    <details className={`group border-b ${large ? 'border-line-strong' : 'border-line'}`}>
      <summary
        className={`flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden ${
          large ? 'min-h-[68px] text-[17px]' : 'min-h-[60px] text-[15px] font-medium'
        }`}
      >
        {title}
        <span
          aria-hidden="true"
          className={`font-extralight transition-transform duration-500 ease-out group-open:rotate-45 ${large ? 'text-2xl' : 'text-[22px]'}`}
        >
          +
        </span>
      </summary>
      <div className={`text-[15px] leading-[2] text-text-2 ${large ? 'pb-7' : 'pb-6'}`}>{children}</div>
    </details>
  )
}
