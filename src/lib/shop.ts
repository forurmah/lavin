/** All shop facts live here. Phone and hours are still unknown placeholders. */
export const shop = {
  name: 'لاوین گالری',
  nameShort: 'لاوین',
  nameLatin: 'LAVIN GALLERY',
  /** From the Instagram page title: «لاوین گالری | ادکلن اورجینال و شرکتی» */
  tagline: 'ادکلن اورجینال و شرکتی',
  instagram: {
    handle: '@lavin_gallery__',
    dmUrl: 'https://ig.me/m/lavin_gallery__',
  },
  telegram: 'https://t.me/Lavin_Gallry',
  address: 'رشت، بلوار دیلمان، شهرک بهشتی، روبروی گلستان دو',
  /** Map search for the boulevard until the owner sends the exact pin. */
  mapUrl: 'https://neshan.org/maps/search/%D8%A8%D9%84%D9%88%D8%A7%D8%B1%20%D8%AF%DB%8C%D9%84%D9%85%D8%A7%D9%86%20%D8%B1%D8%B4%D8%AA',
  phone: '[PHONE]',
  hours: '[HOURS]',
} as const

/** A fact is "known" once the [PLACEHOLDER] has been replaced. Unknown facts are hidden, not shown as brackets. */
export function isKnown(value: string): boolean {
  return value.trim() !== '' && !value.startsWith('[')
}
