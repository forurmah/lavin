import { Link } from 'react-router'
import { getProducts } from '../../lib/api'
import { MOOD_INFO } from '../../lib/catalog'
import { toFaDigits } from '../../lib/format'
import { shop } from '../../lib/shop'
import { useAsync } from '../../lib/useAsync'
import { MOODS, type Mood } from '../../types/product'
import { BottleArt } from '../BottleArt'
import { Img } from '../Img'
import { Reveal } from '../Reveal'

/** Five chapters, morning to night. Each links to the perfumes in that mood, or to the DM if there are none yet. */
export function MoodChapters() {
  // One request for all perfumes; the counts per mood are worked out here.
  const state = useAsync((signal) => getProducts({ category: 'perfume' }, signal), 'perfumes')
  const counts = new Map<Mood, number>()
  for (const p of state.data ?? []) if (p.mood) counts.set(p.mood, (counts.get(p.mood) ?? 0) + 1)

  return (
    <>
      {MOODS.map((mood, i) => (
        <MoodSection key={mood} mood={mood} index={i} count={state.data ? (counts.get(mood) ?? 0) : null} />
      ))}
    </>
  )
}

type MoodSectionProps = {
  mood: Mood
  index: number
  /** null while loading */
  count: number | null
}

function MoodSection({ mood, index, count }: MoodSectionProps) {
  const m = MOOD_INFO[mood]
  const num = toFaDigits(`0${index + 1}`)
  const dark = mood === 'warm' || mood === 'woody'
  const linkClass = 'inline-flex min-h-11 items-center border-b text-sm font-medium transition-opacity duration-300 hover:opacity-75'

  return (
    <section
      aria-labelledby={`mood-${mood}`}
      className={`relative overflow-hidden ${dark ? 'on-dark' : ''}`}
      style={{ backgroundColor: m.bg, color: m.fg }}
    >
      <div
        className={`mx-auto flex max-w-[1360px] flex-col items-center gap-x-[clamp(40px,6vw,96px)] gap-y-10 px-[clamp(20px,4vw,56px)] py-[clamp(72px,9vw,128px)] md:flex-row ${
          index % 2 === 1 ? 'md:flex-row-reverse' : ''
        }`}
      >
        <Reveal className="flex max-w-[520px] flex-1 flex-col gap-[18px]">
          <span className="text-[13px]" style={{ color: m.fg2 }}>حال‌وهوای {num}</span>
          <h2 id={`mood-${mood}`} className="text-[clamp(40px,5vw,68px)] leading-[1.25] font-semibold">
            {m.title}
          </h2>
          <p className="text-[17px] leading-[2]" style={{ color: m.fg2 }}>{m.line}</p>
          <p className="text-sm leading-[1.9]" style={{ color: m.fg2 }}>نت‌ها: {m.notes}</p>
          <div className="mt-2">
            {count === 0 ? (
              <a href={shop.instagram.dmUrl} className={linkClass} style={{ borderColor: m.fg }}>
                از ما بپرسید چه داریم ←
              </a>
            ) : (
              <Link to={`/shop/perfume?mood=${mood}`} className={linkClass} style={{ borderColor: m.fg }}>
                {count ? `دیدن ${toFaDigits(count)} عطر ${m.title} ←` : `دیدن عطرهای ${m.title} ←`}
              </Link>
            )}
          </div>
        </Reveal>

        <div aria-hidden="true" className="relative flex min-h-[260px] w-full flex-1 items-center justify-center md:min-h-[460px]">
          <span className="absolute text-[clamp(180px,22vw,320px)] leading-none font-extralight" style={{ color: m.ghost }}>
            {num}
          </span>
          {m.photo ? (
            // a round photo where the drawn bottle was, framed by a hairline brass ring
            <div className="relative aspect-square w-[min(340px,78%)] md:w-[min(420px,84%)]">
              <span className="absolute -inset-3 rounded-full border border-brass/60 md:-inset-4" />
              <Img src={m.photo} alt="" ratio="1/1" sizes="(min-width: 768px) 420px, 78vw" className="rounded-full" />
            </div>
          ) : (
            <>
              <span className="absolute aspect-square w-[min(360px,70%)] rounded-full md:w-[min(360px,80%)]" style={{ backgroundColor: m.glow }} />
              <BottleArt liquid={m.liquid} label={num} width={170} className="float-slow relative w-[110px] md:w-[170px]" />
            </>
          )}
        </div>
      </div>
    </section>
  )
}
