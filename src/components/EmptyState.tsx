import type { ReactNode } from 'react'

type EmptyStateProps = {
  title: string
  body?: string
  action?: ReactNode
}

export function EmptyState({ title, body, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <span aria-hidden="true" className="mb-2 h-16 w-px bg-line-strong" />
      <p className="text-[28px] leading-[1.6] font-light">{title}</p>
      {body && <p className="max-w-[440px] text-[15px] leading-[1.9] text-text-2">{body}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
