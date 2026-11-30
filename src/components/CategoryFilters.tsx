import { Link, useSearchParams } from 'react-router'
import { listProducts } from '../lib/api'
import { CATEGORY_INFO, MOOD_INFO } from '../lib/catalog'
import { toFaDigits } from '../lib/format'
import { MOODS, type Category, type Mood } from '../types/product'

type FilterBarProps = {
  category: Category
  sub: string | undefined
  mood: Mood | undefined
  /** Products shown right now, or undefined while loading. */
  count: number | undefined
}

type Option = { key: string; label: string; count: number; active: boolean; to: string }

/**
 * The category index: quiet text filters between two hairlines, each with its count.
 * Counts are faceted (each group counts within the other group's choice), options with no products
 * are left out, and a group with a single real choice isn't shown. Filters are links: the state lives
 * in the URL, so a filtered page can be shared.
 */
export function FilterBar({ category, sub, mood, count }: FilterBarProps) {
  const [params] = useSearchParams()

  function href(key: 'sub' | 'mood', value: string | undefined) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    const search = next.toString()
    return search ? `?${search}` : '?'
  }

  const inMood = listProducts({ category, mood })
  const subs: Option[] = [
    { key: 'all', label: 'همه', count: inMood.length, active: sub === undefined, to: href('sub', undefined) },
    ...CATEGORY_INFO[category].filters.map((f) => ({
      key: f.id,
      label: f.label,
      count: inMood.filter((p) => p.subcategory === f.id).length,
      active: sub === f.id,
      // choosing the active one again clears it
      to: href('sub', sub === f.id ? undefined : f.id),
    })),
  ].filter((o) => o.count > 0 || o.active)
  const showSubs = subs.filter((o) => o.key !== 'all').length > 1 || sub !== undefined

  const inSub = listProducts({ category, sub })
  const moods: Option[] =
    category === 'perfume'
      ? MOODS.map((m) => ({
          key: m,
          label: MOOD_INFO[m].title,
          count: inSub.filter((p) => p.mood === m).length,
          active: mood === m,
          to: href('mood', mood === m ? undefined : m),
        })).filter((o) => o.count > 0 || o.active)
      : []
  const showMoods = moods.length > 1 || mood !== undefined

  if (!showSubs && !showMoods) {
    return count ? <p className="border-y border-line py-4 text-[13px] text-text-3">{toFaDigits(count)} محصول</p> : null
  }

  return (
    <div className="border-y border-line py-2">
      {/* Phones: one group per row, split by a hairline. Wider screens: both groups on one line. */}
      <nav aria-label="فیلتر محصولات" className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
        {showSubs && <FilterGroup label={CATEGORY_INFO[category].filterLabel} options={subs} />}
        {showSubs && showMoods && <span aria-hidden="true" className="my-1 h-px bg-line sm:my-0 sm:h-5 sm:w-px sm:bg-line-strong" />}
        {showMoods && <FilterGroup label="فیلتر بر اساس حال‌وهوا" options={moods} />}
      </nav>
      {/* the active filter's count already shows the result count; screen readers still hear the update */}
      <p aria-live="polite" className="sr-only">
        {count === undefined ? '' : `${toFaDigits(count)} محصول`}
      </p>
    </div>
  )
}

function FilterGroup({ label, options }: { label: string; options: Option[] }) {
  return (
    <ul aria-label={label} className="flex flex-wrap items-center gap-x-5 sm:gap-x-6">
      {options.map((o) => (
        <li key={o.key}>
          <Link
            to={o.to}
            preventScrollReset
            aria-current={o.active ? 'true' : undefined}
            // spoken as «مردانه، ۱۰ محصول» instead of the run-together «مردانه۱۰»
            aria-label={`${o.label}، ${toFaDigits(o.count)} محصول`}
            className={`group inline-flex min-h-11 min-w-11 items-center gap-1.5 text-[15px] transition-colors duration-500 ease-out ${
              o.active ? 'text-espresso' : 'text-text-3 hover:text-espresso'
            }`}
          >
            {/* the underline sits right under the word, not at the bottom of the tap area */}
            <span
              className={`underline decoration-1 underline-offset-[9px] transition-colors duration-500 ease-out ${
                o.active ? 'font-medium decoration-brass' : 'font-light decoration-transparent group-hover:decoration-line-strong'
              }`}
            >
              {o.label}
            </span>
            <span className="text-xs text-text-3 tabular-nums">{toFaDigits(o.count)}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
