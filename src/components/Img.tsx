import { useState } from 'react'
import { responsiveSrcSet } from '../lib/images'

type Ratio = '4/5' | '1/1' | '3/4' | '16/7'

type ImgProps = {
  /** null = no photo yet: the calm image-token box is shown on its own. */
  src: string | null
  alt: string
  ratio?: Ratio
  /** Above the fold: load immediately with high priority. Everything else is lazy. */
  priority?: boolean
  /** Defaults to the 400/800 WebP pair when the photo has one. */
  srcSet?: string
  /** How wide the image is on screen, so the browser can pick from srcSet. */
  sizes?: string
  /** Gentle 1.03 zoom when a parent with the `group` class is hovered. */
  zoomOnHover?: boolean
  className?: string
}

const ratios: Record<Ratio, string> = {
  '4/5': 'aspect-[4/5]',
  '1/1': 'aspect-square',
  '3/4': 'aspect-[3/4]',
  '16/7': 'aspect-[16/7]',
}

/**
 * A product image that never shifts the layout (the box has a fixed ratio before the image loads),
 * sits on the image-token background, and fades in softly once loaded.
 */
export function Img({ src, alt, ratio = '4/5', priority = false, srcSet, sizes, zoomOnHover = false, className = '' }: ImgProps) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-image ${ratios[ratio]} ${className}`}>
      {src && !failed && (
        <img
          // a cached image can finish before React attaches onLoad
          ref={(node) => {
            if (node?.complete && node.naturalWidth > 0) setLoaded(true)
          }}
          src={src}
          srcSet={srcSet ?? responsiveSrcSet(src)}
          sizes={sizes ?? '(min-width: 768px) 50vw, 100vw'}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 size-full object-cover transition-[opacity,transform] duration-700 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${zoomOnHover ? 'motion-safe:group-hover:scale-[1.03]' : ''}`}
        />
      )}
    </div>
  )
}
