import { shop } from '../../lib/shop'
import { BottleArt } from '../BottleArt'
import { Button } from '../Button'

/** Warm radial light, the huge faint «لاوین», the signature bottle floating in the middle. */
export function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_70%_65%_at_50%_42%,#FFFDF8_0%,#F5EDE1_40%,#EADFCC_78%,#DCCBAF_100%)]">
      <div className="relative mx-auto flex min-h-[600px] max-w-[1360px] flex-col justify-end px-[clamp(20px,4vw,56px)] pt-6 pb-16 md:min-h-[680px] md:pb-[72px]">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-2 text-center text-[clamp(150px,27vw,400px)] leading-none font-extralight text-[#CDB896] opacity-[0.38] select-none"
        >
          {shop.nameShort}
        </p>

        <div className="float-slow relative mx-auto">
          <BottleArt liquid="#A86A33" label={shop.nameShort} width={230} className="w-[150px] md:w-[230px]" />
        </div>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
          <h1 className="text-[clamp(38px,4.6vw,64px)] leading-[1.3] font-semibold">
            عطر اورجینال،
            <br />
            <span className="font-extralight">برای هر حال‌وهوا.</span>
          </h1>
          <div className="flex max-w-[360px] flex-col gap-[18px]">
            <p className="text-[15px] leading-[2] text-text-2">
              {shop.tagline}، از صبح تازه تا شب عمیق. سبدتان را بچینید و در دایرکت بفرستید؛ قیمت و موجودی را شخصاً
              تأیید می‌کنیم.
            </p>
            <Button to="/shop/perfume" className="self-start">
              دیدن عطرها
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
