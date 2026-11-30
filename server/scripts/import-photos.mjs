// Turns the owner's product posters into site photos: a 4:5 crop around each bottle, saved as
// WebP in two widths (400 and 800) for srcset. Needs ffmpeg on the PATH.
//
//   node server/scripts/import-photos.mjs "C:\path\to\photos"
//
// Each crop was chosen by looking at the poster: it keeps the bottle and leaves out the poster text,
// the decorative bars, and the «FRAGRANCE» inset that shows another brand's box (docs/CONTENT.md says
// other brands' boxes and logos must not appear on the site).
// Eros (LV-05) is deliberately missing: its poster has the Versace Medusa logo on the bottle.
// Its photo is a separate render with that medallion blurred out (see db/products.sql), made by hand.
//
// The output (server/uploads/products/) is git-ignored like all product photos.

import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const sourceDir = process.argv[2]
if (!sourceDir || !existsSync(sourceDir)) {
  console.error('Usage: node server/scripts/import-photos.mjs "<folder with the owner\'s photos>"')
  process.exit(1)
}
const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'uploads', 'products')

// [slug, source file, crop x, crop y, crop height]  (crop width = 0.8 × height → 4:5)
const photos = [
  ['bailando-savagio', 'IMG-20261125-WA0007.jpg', 548, 140, 603],
  ['bailando-zhivago', 'IMG-20261125-WA0008.jpg', 461, 110, 537],
  ['bailando-bentony-intense', 'IMG-20261125-WA0010.jpg', 525, 140, 606],
  ['bailando-crystalino', 'IMG-20261125-WA0013.jpg', 530, 170, 687],
  ['bailando-montana-legendo', 'IMG-20261125-WA0020.jpg', 472, 175, 576],
  ['bailando-ch-man', 'IMG-20261125-WA0022.jpg', 445, 190, 556],
  ['bailando-in-black', 'IMG-20261125-WA0023.jpg', 480, 170, 577],
  ['bailando-good-girlo', 'IMG-20261125-WA0026.jpg', 464, 190, 633],
  ['bailando-paradise-roll-on', 'photo_2026-11-25_20-48-31 (2).jpg', 485, 85, 600],
  ['bailando-summer-scent-roll-on', 'photo_2026-11-25_20-48-32 (2).jpg', 490, 85, 600],
  ['bailando-night-code-roll-on', 'photo_2026-11-25_20-48-32 (3).jpg', 488, 78, 600],
  ['chevignon-best-of', 'Screenshot_2026_11_25_20_36_42_468_edit_com_instagram_android.jpg', 270, 448, 682],
  ['chevignon-togs-unlimited', 'Screenshot_2026_11_25_20_36_58_143_edit_com_instagram_android.jpg', 294, 385, 615],
  ['chevignon-togs-unlimited-white', 'Screenshot_2026_11_25_20_37_13_761_edit_com_instagram_android.jpg', 284, 335, 640],
  ['chevignon-togs-original-green', 'Screenshot_2026_11_25_20_37_28_377_edit_com_instagram_android.jpg', 288, 420, 630],
  ['chevignon-togs-original-burgundy', 'Screenshot_2026_11_25_20_37_48_816_edit_com_instagram_android.jpg', 286, 465, 635],
  ['chevignon-togs-original-blue', 'Screenshot_2026_11_25_20_38_06_497_edit_com_instagram_android.jpg', 290, 425, 625],
]

mkdirSync(outDir, { recursive: true })
let failed = 0

for (const [slug, file, x, y, h] of photos) {
  const input = join(sourceDir, file)
  if (!existsSync(input)) {
    console.error(`missing: ${file}`)
    failed++
    continue
  }
  const w = Math.round(h * 0.8)
  for (const width of [400, 800]) {
    const output = join(outDir, `${slug}-${width}.webp`)
    const filter = `crop=${w}:${h}:${x}:${y},scale=${width}:${width * 1.25}:flags=lanczos`
    const run = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', input, '-vf', filter, '-c:v', 'libwebp', '-quality', '82', output])
    if (run.status !== 0) {
      console.error(`ffmpeg failed for ${slug}-${width}: ${run.stderr?.toString().trim()}`)
      failed++
    }
  }
}

console.log(`${photos.length - failed} of ${photos.length} products written to ${outDir}`)
process.exit(failed ? 1 : 0)
