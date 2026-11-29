type BottleArtProps = {
  /** Colour of the glass, e.g. a mood's "liquid" colour. */
  liquid: string
  /** Large weight-200 text on the bottle, e.g. "۰۱" or "لاوین". */
  label: string
  width?: number
  className?: string
}

/** The Lavin signature bottle from docs/design/Main.dc.html, drawn in SVG (stands in for a hero video). */
export function BottleArt({ liquid, label, width = 170, className = '' }: BottleArtProps) {
  return (
    <svg
      width={width}
      height={Math.round((width * 330) / 230)}
      viewBox="0 0 230 330"
      aria-hidden="true"
      // height follows the width set by CSS, so the bottle never letterboxes when resized
      className={`h-auto ${className}`}
    >
      <circle cx="115" cy="44" r="40" fill="#B89B6A" />
      <circle cx="115" cy="44" r="40" fill="none" stroke="#9C8058" strokeWidth="1" />
      <rect x="95" y="82" width="40" height="26" fill="#C8B08A" />
      <rect x="22" y="106" width="186" height="216" rx="14" fill={liquid} />
      <rect x="22" y="106" width="186" height="216" rx="14" fill="none" stroke="#F7F2EA" strokeOpacity="0.5" strokeWidth="3" />
      <text x="115" y="200" textAnchor="middle" fontFamily="Vazirmatn, Tahoma, sans-serif" fontSize="12" letterSpacing="4" fill="#F7F2EA">
        LAVIN
      </text>
      <text x="115" y="248" textAnchor="middle" fontFamily="Vazirmatn, Tahoma, sans-serif" fontSize="40" fontWeight="200" fill="#F7F2EA">
        {label}
      </text>
    </svg>
  )
}
