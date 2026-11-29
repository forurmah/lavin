import type { BagItem } from '../types/bag'
import { toFaDigits } from './format'

// Right-to-left mark. Instagram decides each line's direction from its first strong letter; a line
// like "۱. Best of…" would otherwise flip to left-to-right and the order would look scrambled.
const RLM = '‏'

/** What the customer typed, on one line, or a dash when empty. */
function clean(value: string): string {
  const flat = value.replace(/\s+/g, ' ').trim()
  return flat === '' ? '—' : flat
}

/**
 * The DM text for the whole bag. Pure: same input, same output, no side effects, so it is easy to test.
 * Each line carries the product code (e.g. LV-13) so the shop recognises the product immediately.
 */
export function buildOrderMessage(items: readonly BagItem[], name: string, city: string): string {
  const lines = items.map(
    (item, i) =>
      `${RLM}${toFaDigits(i + 1)}. ${item.brand} ${item.name} — ${item.variantLabel} × ${toFaDigits(item.qty)} · کد ${item.code}`,
  )

  return [
    'سلام لاوین، از سایت سفارش می‌دهم:',
    ...lines,
    '',
    `نام: ${clean(name)}`,
    `شهر: ${clean(city)}`,
    '',
    'لطفاً قیمت و موجودی را تأیید کنید.',
  ].join('\n')
}

/** The one-tap price question from the product page (format agreed in docs/CONTENT.md). */
export function buildPriceInquiry(product: { code: string; name: string }): string {
  return `سلام، قیمت ${product.code} · ${product.name}؟`
}
