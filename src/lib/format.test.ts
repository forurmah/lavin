import { describe, expect, it } from 'vitest'
import { formatPrice, formatToman, toFaDigits } from './format'

describe('toFaDigits', () => {
  it('converts every Latin digit', () => {
    expect(toFaDigits('0123456789')).toBe('۰۱۲۳۴۵۶۷۸۹')
  })

  it('accepts numbers', () => {
    expect(toFaDigits(42)).toBe('۴۲')
  })

  it('leaves letters and Persian text alone', () => {
    expect(toFaDigits('LV-13 · ۱۰۰ میل')).toBe('LV-۱۳ · ۱۰۰ میل')
  })
})

describe('formatToman', () => {
  it('groups thousands with Persian digits', () => {
    expect(formatToman(4200000)).toBe('۴٬۲۰۰٬۰۰۰ تومان')
  })

  it('handles zero', () => {
    expect(formatToman(0)).toBe('۰ تومان')
  })
})

describe('formatPrice', () => {
  it('says the price is given in the DM when there is none', () => {
    expect(formatPrice(null)).toBe('قیمت در دایرکت')
  })

  it('formats a real price', () => {
    expect(formatPrice(980000)).toBe('۹۸۰٬۰۰۰ تومان')
  })
})
