import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'

type Variant = 'primary' | 'ghost' | 'cream' | 'link'
type Size = 'md' | 'lg'

type CommonProps = {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

/** Internal page → React Router link */
type RouteLinkProps = CommonProps & { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'>
/** External URL (Instagram, Telegram, tel:, map) */
type ExternalLinkProps = CommonProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'>
/** An action on this page */
type ActionButtonProps = CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>

export type ButtonProps = RouteLinkProps | ExternalLinkProps | ActionButtonProps

const base = 'inline-flex items-center justify-center gap-3 text-[15px] transition-colors duration-300 ease-out'

const variants: Record<Variant, string> = {
  primary:
    'border border-espresso bg-espresso px-[30px] font-medium text-champagne hover:border-cognac-light hover:bg-cognac-light disabled:cursor-not-allowed disabled:opacity-60',
  ghost: 'border border-espresso px-[30px] text-espresso hover:bg-espresso hover:text-champagne',
  cream: 'border border-champagne bg-champagne px-8 font-medium text-espresso hover:border-image hover:bg-image',
  link: 'min-h-11 underline decoration-1 underline-offset-8 hover:text-cognac',
}

const sizes: Record<Size, string> = {
  md: 'min-h-[52px]',
  lg: 'min-h-14 text-base',
}

function buttonClass(variant: Variant = 'primary', size: Size = 'md', extra = ''): string {
  const sizeClass = variant === 'link' ? '' : sizes[size]
  return `${base} ${variants[variant]} ${sizeClass} ${extra}`.trim()
}

/** One button style, three elements: a router link, an external link, or a real <button>. */
export function Button(props: ButtonProps) {
  if ('to' in props) {
    const { variant, size, className, children, to, ...rest } = props
    return (
      <Link to={to} className={buttonClass(variant, size, className)} {...rest}>
        {children}
      </Link>
    )
  }
  if ('href' in props) {
    const { variant, size, className, children, href, ...rest } = props
    return (
      <a href={href} className={buttonClass(variant, size, className)} {...rest}>
        {children}
      </a>
    )
  }
  const { variant, size, className, children, type = 'button', ...rest } = props
  return (
    <button type={type} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </button>
  )
}
