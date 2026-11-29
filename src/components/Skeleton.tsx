type SkeletonProps = {
  className?: string
}

/** Loading placeholder in the surface colour. Never a spinner. */
export function Skeleton({ className = '' }: SkeletonProps) {
  return <div aria-hidden="true" className={`animate-pulse bg-surface ${className}`} />
}
