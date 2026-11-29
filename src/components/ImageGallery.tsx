import useEmblaCarousel from 'embla-carousel-react'
import { useEffect, useState } from 'react'
import { toFaDigits } from '../lib/format'
import type { ProductImage } from '../types/product'
import { Img } from './Img'

type ImageGalleryProps = {
  images: ProductImage[]
  name: string
}

/**
 * Phones: one image at a time, swipeable (Embla), with dots.
 * Tablet and up: the design's grid — a large 4:5 image, then square details beneath.
 */
export function ImageGallery({ images, name }: ImageGalleryProps) {
  if (images.length === 0) return <Img src={null} alt="" ratio="4/5" />

  return (
    <>
      <PhoneCarousel images={images} name={name} />
      <div className="hidden grid-cols-2 gap-3 md:grid">
        {images.map((img, i) => {
          // first image large; the rest in pairs of squares. A detail left without a partner
          // spans the row as a wide crop instead of leaving half the row empty.
          const lonelyLast = i > 0 && i === images.length - 1 && (images.length - 1) % 2 === 1
          return (
            <Img
              key={img.url}
              src={img.url}
              alt={img.alt ?? name}
              ratio={i === 0 ? '4/5' : lonelyLast ? '16/7' : '1/1'}
              priority={i === 0}
              className={i === 0 || lonelyLast ? 'col-span-2' : ''}
            />
          )
        })}
      </div>
    </>
  )
}

function PhoneCarousel({ images, name }: ImageGalleryProps) {
  const [viewportRef, embla] = useEmblaCarousel({ direction: 'rtl' })
  const [selected, setSelected] = useState(0)

  useEffect(() => {
    if (!embla) return
    const onSelect = () => setSelected(embla.selectedScrollSnap())
    embla.on('select', onSelect)
    return () => {
      embla.off('select', onSelect)
    }
  }, [embla])

  return (
    <section aria-roledescription="carousel" aria-label={`تصاویر ${name}`} className="md:hidden">
      <div ref={viewportRef} className="overflow-hidden" dir="rtl">
        <div className="flex">
          {images.map((img, i) => (
            <div
              key={img.url}
              role="group"
              aria-roledescription="slide"
              aria-label={`${toFaDigits(i + 1)} از ${toFaDigits(images.length)}`}
              className="min-w-0 flex-[0_0_100%]"
            >
              <Img src={img.url} alt={img.alt ?? name} ratio="4/5" priority={i === 0} />
            </div>
          ))}
        </div>
      </div>
      {images.length > 1 && (
        <div className="mt-2 flex justify-center">
          {images.map((img, i) => (
            <button
              key={img.url}
              type="button"
              onClick={() => embla?.scrollTo(i)}
              aria-label={`تصویر ${toFaDigits(i + 1)}`}
              aria-current={i === selected ? 'true' : undefined}
              className="group inline-flex size-11 items-center justify-center"
            >
              <span
                className={`block h-px w-6 transition-colors duration-500 ${i === selected ? 'bg-espresso' : 'bg-line-strong'}`}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
