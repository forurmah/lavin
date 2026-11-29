import { Accordion } from '../components/Accordion'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { shop } from '../lib/shop'

const steps = [
  {
    num: '۰۱',
    title: 'انتخاب کنید',
    body: 'عطر، آرایشی و اکسسوری را ببینید. در هر محصول، حجم یا رنگ را انتخاب کنید و به سبد اضافه کنید. هر وقت خواستید تعداد را تغییر دهید یا حذف کنید.',
  },
  {
    num: '۰۲',
    title: 'سبد را در دایرکت بفرستید',
    body: 'دکمهٔ «کپی پیام و ارسال در دایرکت» را بزنید. فهرست سبد، با کد هر محصول، کپی می‌شود و دایرکت اینستاگرام لاوین باز می‌شود. فقط جای‌گذاری کنید و بفرستید.',
  },
  {
    num: '۰۳',
    title: 'تأیید می‌کنیم',
    body: 'موجودی و قیمت نهایی را در دایرکت اعلام می‌کنیم. پس از موافقت شما، پرداخت و ارسال به هر جای ایران را هماهنگ می‌کنیم.',
  },
]

const faq = [
  {
    q: 'چرا قیمت‌ها در سایت نیست؟',
    a: 'موجودی و قیمت عطر مرتب تغییر می‌کند. برای همین قیمت هر محصول را در دایرکت اعلام می‌کنیم؛ کافی است کد محصول (مثل LV-13) را بفرستید.',
  },
  {
    q: 'چرا باید متن را خودم جای‌گذاری کنم؟',
    a: 'اینستاگرام اجازه نمی‌دهد سایت‌ها پیام را از پیش در دایرکت بنویسند. برای همین متن سفارش را برایتان کپی می‌کنیم تا فقط یک بار جای‌گذاری کنید.',
  },
  { q: 'به خارج از رشت هم ارسال دارید؟', a: 'بله، به سراسر ایران. هزینه و زمان ارسال همراه تأیید سفارش اعلام می‌شود.' },
  {
    q: 'کالاها اورجینال هستند؟',
    a: 'لاوین ادکلن اورجینال و شرکتی می‌فروشد و پیش از خرید، نوع هر محصول را شفاف به شما می‌گوید.',
  },
  { q: 'در انتخاب کمکم می‌کنید؟', a: 'همیشه، و رایگان. در دایرکت بگویید چه بویی دوست دارید و برای چه موقعیتی.' },
]

export default function Ordering() {
  return (
    <>
      <title>{`شیوهٔ سفارش — ${shop.name}`}</title>
      <Container className="flex flex-col gap-7 py-16 md:py-24">
        <p className="text-sm text-cognac">شیوهٔ سفارش</p>
        <h1 className="max-w-[900px] text-[clamp(40px,5.6vw,80px)] leading-[1.3] font-extralight text-balance">
          سه قدم، و یک آدم واقعی آن طرف گفت‌وگو.
        </h1>
        <p className="max-w-[560px] text-[17px] leading-[2] text-text-2">
          نه صفحهٔ پرداخت داریم نه فرم کارت. سبد شما تبدیل به یک پیام در دایرکت اینستاگرام می‌شود؛ ما موجودی و قیمت
          نهایی را تأیید می‌کنیم و بقیهٔ کار را با شما هماهنگ می‌کنیم.
        </p>
      </Container>

      <Container className="pb-24 md:pb-[120px]">
        <ol className="flex flex-col border-b border-espresso">
          {steps.map((step) => (
            <li key={step.num} className="border-t border-espresso py-10 md:py-12">
              <Reveal className="grid gap-x-16 gap-y-6 md:grid-cols-2">
                <span className="text-[clamp(72px,9vw,128px)] leading-none font-extralight text-cognac">{step.num}</span>
                <div className="flex max-w-[520px] flex-col gap-3.5">
                  <h2 className="text-[28px] font-light md:text-[34px]">{step.title}</h2>
                  <p className="text-base leading-[2] text-text-2">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>

      <section aria-labelledby="faq-h" className="bg-surface py-20 md:py-[120px]">
        <Container className="grid items-start gap-x-24 gap-y-12 md:grid-cols-2">
          <h2 id="faq-h" className="text-[clamp(32px,3.6vw,48px)] leading-[1.4] font-light">
            خوب است بدانید
          </h2>
          <div className="flex flex-col border-t border-line-strong">
            {faq.map((item) => (
              <Accordion key={item.q} title={item.q} size="lg">
                <p>{item.a}</p>
              </Accordion>
            ))}
          </div>
        </Container>
      </section>

      <Container className="flex flex-col items-center gap-7 py-20 text-center md:py-[120px]">
        <h2 className="text-[clamp(32px,3.6vw,48px)] font-light">هر وقت آماده بودید.</h2>
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <Button to="/shop/perfume">شروع انتخاب</Button>
          <Button variant="link" to="/bag">
            رفتن به سبد
          </Button>
        </div>
      </Container>
    </>
  )
}
