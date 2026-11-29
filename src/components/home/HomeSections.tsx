import { shop } from '../../lib/shop'
import { Button } from '../Button'
import { Container } from '../Container'
import { Reveal } from '../Reveal'

/** «هر عطر یک حال‌وهواست…» with a thin vertical line, like a pause in the story. */
export function Statement() {
  return (
    <section className="mx-auto flex max-w-[820px] flex-col items-center gap-12 px-[clamp(20px,5vw,40px)] pt-24 pb-10 text-center md:pt-[120px]">
      <Reveal>
        <p className="text-[clamp(24px,3vw,40px)] leading-[1.75] font-light text-balance">
          هر عطر یک حال‌وهواست. یکی صبحِ پنجرهٔ باز است، یکی شبی که دیر تمام می‌شود. ما در لاوین کمکتان می‌کنیم{' '}
          <span className="font-semibold text-cognac">مال خودتان</span> را پیدا کنید.
        </p>
      </Reveal>
      <span aria-hidden="true" className="h-24 w-px bg-line-strong" />
    </section>
  )
}

/** A real shop in Rasht: the trust section. Photos of the shop replace the text-only version later. */
export function StoreSection() {
  return (
    <section aria-labelledby="store-h" className="py-24 md:py-32">
      <Container>
        <Reveal className="flex flex-col items-center gap-[18px] text-center">
          <span className="text-[13px] text-cognac">یک فروشگاه واقعی در رشت</span>
          <h2 id="store-h" className="max-w-[760px] text-[clamp(28px,3.6vw,48px)] leading-[1.6] font-light text-balance">
            فقط یک پیج اینستاگرام نیستیم؛ <span className="font-semibold">پیشخوانی داریم که می‌توانید به آن سر بزنید.</span>
          </h2>
          <p className="max-w-[560px] text-base leading-[2] text-text-2">
            سفارش از شهری دیگر یعنی اعتماد به کسانی که هنوز ندیده‌اید. فروشگاه ما در {shop.address} است؛ همان آدم‌هایی
            که بسته‌تان را آماده می‌کنند، به دایرکت‌ها هم جواب می‌دهند.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <Button variant="ghost" to="/contact">
              مسیریابی و تماس
            </Button>
            <Button variant="link" to="/about">
              دربارهٔ فروشگاه
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/** Sunset section: free consultation in the DM (the perfume finder replaces this in v2). */
export function ConsultSection() {
  return (
    <section
      aria-labelledby="consult-h"
      className="on-dark relative overflow-hidden bg-[radial-gradient(ellipse_60%_55%_at_50%_82%,#C9A272_0%,#8A4B2A_20%,#4A2A1C_45%,#1F1611_75%,#17100C_100%)] text-champagne"
    >
      <Reveal className="mx-auto flex max-w-[900px] flex-col items-center gap-6 px-[clamp(20px,5vw,40px)] pt-28 pb-32 text-center md:pt-[140px] md:pb-[160px]">
        <span className="text-[13px] text-[#D9C6A8]">مشاورهٔ رایگان انتخاب ادکلن</span>
        <h2 id="consult-h" className="text-[clamp(34px,4.6vw,64px)] leading-[1.45] font-light text-balance">
          نمی‌دانید کدام حال‌وهوا <span className="font-semibold">مال شماست؟</span>
        </h2>
        <p className="max-w-[520px] text-base leading-[2] text-[#EDE2D2]">
          در دایرکت بگویید چه بویی دوست دارید و برای چه موقعیتی؛ از موجودی امروز، چند پیشنهاد برایتان می‌فرستیم.
        </p>
        <Button variant="cream" href={shop.instagram.dmUrl} className="mt-2">
          پرسیدن در دایرکت
        </Button>
      </Reveal>
    </section>
  )
}

const steps = [
  { num: '۰۱', title: 'انتخاب کنید', body: 'حجم یا رنگ را انتخاب کنید و به سبد اضافه کنید.' },
  { num: '۰۲', title: 'در دایرکت بفرستید', body: 'متن سبد کپی می‌شود و دایرکت لاوین باز می‌شود؛ جای‌گذاری کنید و بفرستید.' },
  { num: '۰۳', title: 'تأیید می‌کنیم', body: 'قیمت و موجودی را اعلام می‌کنیم و ارسال به سراسر ایران را هماهنگ می‌کنیم.' },
]

export function HowItWorks() {
  return (
    <section aria-labelledby="how-h" className="py-24 md:py-[120px]">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="how-h" className="text-[clamp(28px,3.4vw,46px)] leading-[1.5] font-light">
            بدون پرداخت آنلاین. <span className="font-semibold">یک آدم واقعی تأیید می‌کند.</span>
          </h2>
          <Button variant="link" to="/ordering">
            جزئیات شیوهٔ سفارش
          </Button>
        </div>
        <ol className="grid gap-12 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.num}>
              <Reveal delay={i * 0.08} className="flex flex-col gap-3.5 border-t border-espresso pt-6">
                <span className="text-[56px] leading-[1.1] font-extralight text-cognac">{step.num}</span>
                <h3 className="text-[19px] font-semibold">{step.title}</h3>
                <p className="text-[15px] leading-[1.9] text-text-2">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
