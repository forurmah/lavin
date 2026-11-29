import { shop } from '../../lib/shop'
import { Button } from '../Button'
import { HeroVideo } from './HeroVideo'

/**
 * Opens with the owner's bottle film.
 * Phones: a portrait crop of the film (the bottle stays centred), the heading underneath.
 * Desktop: the film across the full width, the heading resting in the warm light beside the bottle.
 */
export function HomeHero() {
  return (
    <section className="relative">
      <div className="relative aspect-[4/5] overflow-hidden bg-image md:aspect-auto md:h-[min(78vh,720px)] md:min-h-[560px]">
        <HeroVideo />
        {/* soft light on the start side so the heading reads on desktop; gradients only as light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-l from-champagne/75 via-champagne/25 to-transparent md:block"
        />
      </div>

      <div className="relative mx-auto max-w-[1360px] px-[clamp(20px,4vw,56px)] pt-10 pb-16 md:pointer-events-none md:absolute md:inset-x-0 md:bottom-0 md:pt-0 md:pb-[72px]">
        <div className="flex max-w-[460px] flex-col gap-6 md:pointer-events-auto">
          <h1 className="text-[clamp(36px,4.6vw,64px)] leading-[1.3] font-semibold">
            عطر اورجینال،
            <br />
            <span className="font-extralight">برای هر حال‌وهوا.</span>
          </h1>
          <p className="max-w-[360px] text-[15px] leading-[2] text-text-2">
            {shop.tagline}، از صبح تازه تا شب عمیق. سبدتان را بچینید و در دایرکت بفرستید؛ قیمت و موجودی را شخصاً
            تأیید می‌کنیم.
          </p>
          <Button to="/shop/perfume" className="self-start">
            دیدن عطرها
          </Button>
        </div>
      </div>
    </section>
  )
}
