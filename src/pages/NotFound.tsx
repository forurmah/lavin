import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { shop } from '../lib/shop'

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center gap-7 pt-24 pb-28 text-center md:pt-[140px] md:pb-40">
      <title>{`صفحه پیدا نشد — ${shop.name}`}</title>
      <p aria-hidden="true" className="text-[clamp(120px,18vw,240px)] leading-[0.9] font-extralight text-cognac">
        ۴۰۴
      </p>
      <h1 className="text-[clamp(28px,3.6vw,44px)] leading-[1.5] font-light">این صفحه مثل عطر، پریده است.</h1>
      <p className="max-w-[460px] text-base leading-[2] text-text-2">
        شاید پیوند قدیمی است، یا محصول دیگر در سایت نیست. ممکن است هنوز داشته باشیمش؛ فقط بپرسید.
      </p>
      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
        <Button to="/">بازگشت به خانه</Button>
        <Button variant="link" to="/shop/perfume">
          دیدن عطرها
        </Button>
        <Button variant="link" href={shop.instagram.dmUrl}>
          پرسیدن در دایرکت
        </Button>
      </div>
    </Container>
  )
}
