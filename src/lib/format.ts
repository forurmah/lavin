const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹'

/** "12" → "۱۲". Leaves everything that isn't a Latin digit untouched. */
export function toFaDigits(value: string | number): string {
  return String(value).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)])
}

const tomanFormat = new Intl.NumberFormat('fa-IR')

/** 4200000 → "۴٬۲۰۰٬۰۰۰ تومان" */
export function formatToman(amount: number): string {
  return `${tomanFormat.format(amount)} تومان`
}

/** Prices are confirmed in the DM, so a missing price is a normal state, not an error. */
export function formatPrice(amount: number | null): string {
  return amount === null ? 'قیمت در دایرکت' : formatToman(amount)
}
