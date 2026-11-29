import { describe, expect, it } from 'vitest'
import type { BagItem } from '../types/bag'
import { buildOrderMessage, buildPriceInquiry } from './order'

const RLM = '‏'

const bestOf: BagItem = {
  variantId: 13,
  productId: 13,
  slug: 'chevignon-best-of',
  code: 'LV-13',
  brand: 'شوینیون',
  name: 'Best of Chevignon',
  variantLabel: 'ادو تویلت',
  imageUrl: null,
  qty: 1,
}

const savagio: BagItem = {
  variantId: 1,
  productId: 1,
  slug: 'bailando-savagio',
  code: 'LV-01',
  brand: 'بایلندو',
  name: 'Savagio pour homme',
  variantLabel: 'ادو پرفیوم · ۱۰۰ میل',
  imageUrl: null,
  qty: 2,
}

describe('buildOrderMessage', () => {
  it('writes the full message for one item', () => {
    expect(buildOrderMessage([bestOf], 'مهسا', 'رشت')).toBe(
      [
        'سلام لاوین، از سایت سفارش می‌دهم:',
        `${RLM}۱. شوینیون Best of Chevignon — ادو تویلت × ۱ · کد LV-13`,
        '',
        'نام: مهسا',
        'شهر: رشت',
        '',
        'لطفاً قیمت و موجودی را تأیید کنید.',
      ].join('\n'),
    )
  })

  it('numbers several items and writes quantities with Persian digits', () => {
    const lines = buildOrderMessage([bestOf, savagio], 'مهسا', 'رشت').split('\n')
    expect(lines[1]).toBe(`${RLM}۱. شوینیون Best of Chevignon — ادو تویلت × ۱ · کد LV-13`)
    expect(lines[2]).toBe(`${RLM}۲. بایلندو Savagio pour homme — ادو پرفیوم · ۱۰۰ میل × ۲ · کد LV-01`)
  })

  it('uses a dash when name or city is empty', () => {
    const message = buildOrderMessage([bestOf], '', '   ')
    expect(message).toContain('نام: —')
    expect(message).toContain('شهر: —')
  })

  it('trims and flattens what the customer typed', () => {
    const message = buildOrderMessage([bestOf], '  مهسا \n احمدی ', ' رشت ')
    expect(message).toContain('نام: مهسا احمدی')
    expect(message).toContain('شهر: رشت\n')
  })

  it('starts each item line with a right-to-left mark so Latin names keep the Persian order', () => {
    const itemLines = buildOrderMessage([bestOf, savagio], '', '').split('\n').slice(1, 3)
    expect(itemLines.every((line) => line.startsWith(RLM))).toBe(true)
  })

  it('does not change the items it is given (pure function)', () => {
    const items = [bestOf]
    const before = JSON.stringify(items)
    buildOrderMessage(items, 'مهسا', 'رشت')
    expect(JSON.stringify(items)).toBe(before)
  })
})

describe('buildPriceInquiry', () => {
  it('asks for the price by code and name, as in docs/CONTENT.md', () => {
    expect(buildPriceInquiry({ code: 'LV-13', name: 'Best of Chevignon' })).toBe('سلام، قیمت LV-13 · Best of Chevignon؟')
  })
})
