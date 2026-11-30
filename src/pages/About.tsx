import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Img } from '../components/Img'
import { Reveal } from '../components/Reveal'
import { shop } from '../lib/shop'

// Only facts the owner has confirmed (docs/CONTENT.md). The longer story waits for her own words.
const promises = [
  { title: 'اورجینال و شرکتی', body: 'نوع هر ادکلن را پیش از خرید شفاف می‌گوییم؛ همان دو گروهی که در پیج اینستاگرام هم جدا کرده‌ایم.' },
  { title: 'مشاورهٔ رایگان', body: 'کمک در انتخاب ادکلن، برای خودتان یا برای هدیه، در فروشگاه یا در دایرکت و بدون هزینه.' },
  { title: 'ارسال به سراسر ایران', body: 'از رشت به هر جای کشور. برای مناسبت‌های خاص، بسته‌بندی هدیهٔ سفارشی هم آماده می‌کنیم.' },
]

export default function About() {
  return (
    <>
      <title>{`دربارهٔ فروشگاه — ${shop.name}`}</title>
      <Container className="flex flex-col gap-7 pt-16 pb-16 md:pt-24 md:pb-20">
        <p className="text-sm text-cognac">دربارهٔ فروشگاه</p>
        <h1 className="max-w-[980px] text-[clamp(40px,5.6vw,80px)] leading-[1.3] font-extralight text-balance">
          گالری کوچکی از عطر، در بلوار دیلمان.
        </h1>
      </Container>

      {/* The shop's own shelves (portrait photo) beside the story, instead of a wide strip that would crop it thin */}
      <Container className="grid items-center gap-x-[clamp(40px,6vw,96px)] gap-y-12 pb-20 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:pb-[120px]">
        <Reveal>
          <Img
            src="/media/shop-shelves-800.webp"
            alt="قفسه‌های عطر در فروشگاه لاوین گالری، رشت"
            ratio="4/5"
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
          />
        </Reveal>
        <div className="flex flex-col gap-8">
          <h2 className="text-[clamp(28px,3.4vw,44px)] leading-[1.5] font-light">
            یک پیشخوان واقعی، <span className="font-semibold">پشت هر پیام دایرکت.</span>
          </h2>
          <div className="flex max-w-[520px] flex-col gap-5 text-[17px] leading-[2.1] text-text-2">
            <p>
              {shop.name} فروشگاهی در رشت است: {shop.tagline}، لوازم آرایشی و اکسسوری زیبایی. هر پیامی که در دایرکت
              می‌رسد را همان کسانی جواب می‌دهند که پشت پیشخوان ایستاده‌اند.
            </p>
            <p>بیایید و عطر را روی پوست امتحان کنید، یا در دایرکت بگویید چه دوست دارید تا رایگان مشاوره بدهیم.</p>
          </div>
        </div>
      </Container>

      <section aria-labelledby="promise-h" className="bg-surface py-20 md:py-[120px]">
        <Container className="flex flex-col gap-14">
          <h2 id="promise-h" className="text-[clamp(32px,3.6vw,48px)] font-light">
            قول ما
          </h2>
          <ul className="grid gap-12 md:grid-cols-3">
            {promises.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.08} className="flex flex-col gap-3.5 border-t border-espresso pt-6">
                  <h3 className="text-[26px] font-normal">{p.title}</h3>
                  <p className="text-[15px] leading-[2] text-text-2">{p.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Container className="flex flex-col items-start gap-6 py-20 md:py-[120px]">
        <p className="text-[28px] leading-[1.6] font-light">بیایید و قبل از انتخاب بویشان کنید.</p>
        <p className="text-[15px] leading-[2] text-text-2">{shop.address}</p>
        <Button variant="ghost" to="/contact">
          مسیریابی و تماس
        </Button>
      </Container>
    </>
  )
}
