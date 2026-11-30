import type { Category, Mood, ProductListItem } from '../types/product'

// Persian copy and labels for departments, filters and moods. Copy comes from the design files,
// adjusted to what the shop actually sells (docs/CONTENT.md).

type Filter = { id: string; label: string }

type CategoryInfo = {
  title: string
  short: string
  intro: string
  filterLabel: string
  filters: Filter[]
}

export const CATEGORY_INFO: Record<Category, CategoryInfo> = {
  perfume: {
    title: 'عطر و ادکلن',
    short: 'عطر',
    intro: 'ادکلن اورجینال و شرکتی. به فروشگاه بیایید و روی پوست امتحان کنید، یا از مشاورهٔ رایگان ما در دایرکت کمک بگیرید.',
    filterLabel: 'فیلتر بر اساس مصرف‌کننده',
    filters: [
      { id: 'women', label: 'زنانه' },
      { id: 'men', label: 'مردانه' },
      { id: 'unisex', label: 'یونیسکس' },
    ],
  },
  makeup: {
    title: 'آرایشی',
    short: 'آرایشی',
    intro: 'کرم پودر، رژ لب و آرایش چشم. رنگ را در فروشگاه برایتان انتخاب می‌کنیم، یا عکسی در نور روز در دایرکت بفرستید.',
    filterLabel: 'فیلتر بر اساس نوع',
    filters: [
      { id: 'face', label: 'صورت' },
      { id: 'lips', label: 'لب' },
      { id: 'eyes', label: 'چشم' },
    ],
  },
  accessory: {
    title: 'اکسسوری',
    short: 'اکسسوری',
    intro: 'جزئیات کنار آیین عطر: مراقبت بدن، ابزار، همراه سفر و جعبهٔ هدیه.',
    filterLabel: 'فیلتر بر اساس نوع',
    filters: [
      { id: 'body', label: 'مراقبت بدن' },
      { id: 'tools', label: 'ابزار' },
      { id: 'travel', label: 'سفری' },
      { id: 'gift', label: 'هدیه' },
    ],
  },
}

export function isSubcategoryOf(category: Category, sub: string | null): sub is string {
  return sub !== null && CATEGORY_INFO[category].filters.some((f) => f.id === sub)
}

export function subcategoryLabel(category: Category, sub: string | null): string | null {
  return CATEGORY_INFO[category].filters.find((f) => f.id === sub)?.label ?? null
}

/** The small grey line on a card: «شوینیون · مردانه» */
export function productMeta(product: Pick<ProductListItem, 'brand' | 'category' | 'subcategory'>): string {
  const sub = subcategoryLabel(product.category, product.subcategory)
  return sub ? `${product.brand} · ${sub}` : product.brand
}

type MoodInfo = {
  title: string
  line: string
  notes: string
  /** Section colours from docs/design/Main.dc.html (morning → night). */
  bg: string
  fg: string
  fg2: string
  ghost: string
  glow: string
  liquid: string
  /** Optional round photo (an -800.webp with a -400.webp beside it) shown instead of the drawn bottle. */
  photo?: string
}

export const MOOD_INFO: Record<Mood, MoodInfo> = {
  fresh: {
    title: 'تازه و پاک',
    line: 'صبحی که پنجره باز است و هوا هنوز خنک. سبک، روشن و بی‌دغدغه.',
    notes: 'ترنج، لیمو، نت‌های دریایی، اسطوخودوس',
    bg: '#FAF6EF', fg: '#1C1410', fg2: '#54463B', ghost: '#EFE6D8', glow: '#F1E8DA', liquid: '#C9A46A',
    // Note: shows Giorgio Armani's My Way (not sold by Lavin, other brand's name visible); owner's choice, 30 Nov 2026
    photo: '/media/mood-fresh-800.webp',
  },
  floral: {
    title: 'گلی و لطیف',
    line: 'گلبرگ روی پوست؛ رمانتیک و شیک، از صبح تا شب همراه.',
    notes: 'رز، یاس، زنبق، گل صد تومانی',
    bg: '#F1E8DB', fg: '#1C1410', fg2: '#54463B', ghost: '#E6DACA', glow: '#E9DFD0', liquid: '#B9826B',
    // Note: shows Dior's Miss Dior (not sold by Lavin, other brand's name visible); owner's choice, 30 Nov 2026
    photo: '/media/mood-floral-800.webp',
  },
  sweet: {
    title: 'شیرین و دلنشین',
    line: 'گرمایی نرم مثل یک شال کشمیر؛ نزدیک به پوست و دوست‌داشتنی.',
    notes: 'وانیل، تونکا، پرالین، مشک',
    bg: '#E3D1B3', fg: '#1C1410', fg2: '#1C1410', ghost: '#D8C29F', glow: '#DCC8A8', liquid: '#9E6A3C',
    // Note: shows Kayali's Vanilla 28 (not sold by Lavin, other brand's name visible); owner's choice, 30 Nov 2026.
    // The square was widened with a mirrored, blurred backdrop so the ingredients below the bottle fit in the circle.
    photo: '/media/mood-sweet-800.webp',
  },
  warm: {
    title: 'گرم و ادویه‌ای',
    line: 'وقتی نور کهربایی می‌شود. ادویه و رزین، درخشان و به‌یادماندنی.',
    notes: 'زعفران، دارچین، کهربا، آلو خشک',
    bg: '#8A4B2A', fg: '#F7F2EA', fg2: '#EFE4D3', ghost: '#955533', glow: '#9C5A37', liquid: '#5E2A15',
    // Note: shows Maison Gatoré's Blush Amber (not sold by Lavin, other brand's name visible); owner's choice, 30 Nov 2026.
    // The square was widened by stretching the backdrop's edge pixels, so the ingredients fit in the circle.
    photo: '/media/mood-warm-800.webp',
  },
  woody: {
    title: 'عمیق و چوبی',
    line: 'شبی که دیر تمام می‌شود. چوب و دود؛ ساعت‌ها می‌ماند و ردی آرام به جا می‌گذارد.',
    notes: 'عود، چوب صندل، سدر، خس‌خس',
    bg: '#2A1D17', fg: '#F7F2EA', fg2: '#D9C6A8', ghost: '#36271F', glow: '#3D2C23', liquid: '#5A1F1A',
    // Note: shows Tom Ford's Tobacco Vanille (not sold by Lavin, other brand's name visible); owner's choice, 30 Nov 2026
    photo: '/media/mood-woody-800.webp',
  },
}
