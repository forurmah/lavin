import type { ReactNode } from 'react'

type ContainerProps = {
  children: ReactNode
  className?: string
}

/** Page width: 1280px max, side padding from 20px on phones to 80px on desktop. */
export function Container({ children, className = '' }: ContainerProps) {
  return <div className={`mx-auto w-full max-w-[1280px] px-[clamp(20px,5vw,80px)] ${className}`}>{children}</div>
}
