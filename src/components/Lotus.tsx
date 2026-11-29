type LotusProps = {
  /** Width in px; the mark is square. */
  size?: number
  className?: string
}

/**
 * The Lavin lotus, cut from the shop's own logo (public/brand/lotus.png is a transparent mask).
 * It is painted with `currentColor` through a CSS mask, so it takes any brand colour from its parent:
 * `text-brass`, `text-cognac`… Decorative: the link around it carries the name.
 */
export function Lotus({ size = 24, className = '' }: LotusProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current [mask:url(/brand/lotus.png)_center/contain_no-repeat] ${className}`}
      style={{ width: size, height: size }}
    />
  )
}
