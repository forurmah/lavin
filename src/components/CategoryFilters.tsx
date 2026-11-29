import { Link } from 'react-router'
import { CATEGORY_INFO, MOOD_INFO } from '../lib/catalog'
import { CATEGORIES, type Category, type Mood } from '../types/product'
import { Chip } from './Chip'
import { CloseIcon } from './icons'

type DepartmentTabsProps = {
  active: Category
}

/** Perfume / makeup / accessory. Each is its own page, so these are links, not buttons. */
export function DepartmentTabs({ active }: DepartmentTabsProps) {
  return (
    <nav aria-label="بخش‌ها" className="self-start">
      <ul className="flex flex-wrap gap-1 border border-line bg-surface p-1.5">
        {CATEGORIES.map((id) => {
          const on = id === active
          return (
            <li key={id}>
              <Link
                to={`/shop/${id}`}
                aria-current={on ? 'page' : undefined}
                className={`inline-flex min-h-[52px] items-center px-5 text-base transition-colors duration-300 sm:px-[26px] sm:text-lg ${
                  on ? 'bg-espresso font-medium text-champagne' : 'font-light text-text-2 hover:text-espresso'
                }`}
              >
                {CATEGORY_INFO[id].title}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

type SubcategoryChipsProps = {
  category: Category
  active: string | undefined
  mood: Mood | undefined
  onSub: (sub: string | undefined) => void
  onClearMood: () => void
}

/** "All / women / men / unisex", plus a removable mood chip when the visitor came from a mood on Home. */
export function SubcategoryChips({ category, active, mood, onSub, onClearMood }: SubcategoryChipsProps) {
  const info = CATEGORY_INFO[category]
  return (
    <div role="group" aria-label={info.filterLabel} className="flex flex-wrap gap-2.5">
      <Chip pressed={active === undefined} onClick={() => onSub(undefined)}>
        همه
      </Chip>
      {info.filters.map((f) => (
        <Chip key={f.id} pressed={active === f.id} onClick={() => onSub(active === f.id ? undefined : f.id)}>
          {f.label}
        </Chip>
      ))}
      {mood && (
        <button
          type="button"
          onClick={onClearMood}
          aria-label={`برداشتن فیلتر حال‌وهوای ${MOOD_INFO[mood].title}`}
          className="inline-flex min-h-11 items-center gap-2 border border-cognac px-4 text-sm text-cognac transition-colors duration-300 hover:bg-cognac hover:text-champagne"
        >
          حال‌وهوا: {MOOD_INFO[mood].title}
          <CloseIcon size={16} />
        </button>
      )}
    </div>
  )
}
