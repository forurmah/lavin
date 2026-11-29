/**
 * Product photos are saved in two widths next to each other: name-400.webp and name-800.webp
 * (server/scripts/import-photos.mjs). The database stores the 800 one; from it we build a srcset so
 * a phone downloads the small file and a large screen the big one.
 */
export function responsiveSrcSet(src: string | null): string | undefined {
  if (!src || !src.endsWith('-800.webp')) return undefined
  const small = src.replace(/-800\.webp$/, '-400.webp')
  return `${small} 400w, ${src} 800w`
}
