// Builds the Lavin lotus assets from the shop's logo image, with the flower exactly centred.
//
//   node scripts/make-brand-icons.mjs "<path to logo image>"
//
// 1. Keeps only the pink lotus (pixels where red is much higher than green): no background, no wordmark.
// 2. Measures the flower's exact edges and crops to them, so no stray margin pushes it off-centre.
// 3. Places it in the middle of each square. Sizes are kept even/odd to match the square,
//    so the margins on both sides are equal to the pixel.
// Writes public/brand/lotus.png (mask for the header) and public/icon-{32,180,512}.png (favicons).
// Needs ffmpeg on the PATH.

import { spawnSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = process.argv[2]
if (!source) {
  console.error('Usage: node scripts/make-brand-icons.mjs "<logo image>"')
  process.exit(1)
}
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const ESPRESSO = '0x1C1410'
// keep pixels where red exceeds green by a lot; the blue/green/yellow letters fail this test
const KEY = "a='clip((r(X,Y)-g(X,Y)-45)*255/100,0,255)'"

function ffmpeg(args) {
  const run = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], { maxBuffer: 1 << 28 })
  if (run.status !== 0) throw new Error(run.stderr.toString())
  return run.stdout
}

function size(file) {
  const out = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', file])
  return out.stdout.toString().trim().split(',').map(Number)
}

// 1 + 2: flower pixels and their bounding box. The lowest wordmark letter starts below the petal
// tip, so only the upper 70% of the logo is searched.
const [w, h] = size(source)
const searchH = Math.round(h * 0.7)
const raw = ffmpeg(['-i', source, '-vf', `format=rgba,crop=${w}:${searchH}:0:0,geq=r='255':g='255':b='255':${KEY}`, '-f', 'rawvideo', '-pix_fmt', 'rgba', '-'])
let x0 = w, y0 = searchH, x1 = -1, y1 = -1
for (let y = 0; y < searchH; y++) {
  for (let x = 0; x < w; x++) {
    if (raw[(y * w + x) * 4 + 3] > 127) {
      x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y)
    }
  }
}
if (x1 < 0) throw new Error('No pink flower found in the image')
const fw = x1 - x0 + 1
const fh = y1 - y0 + 1
console.log(`flower found at ${x0},${y0}, ${fw}x${fh}px`)

/** Scale the flower to fit `box` px, with width and height of the same parity as `square` so it centres exactly. */
function fit(square, box) {
  const scale = Math.min(box / fw, box / fh)
  const even = (n) => (Math.round(n) % 2 === square % 2 ? Math.round(n) : Math.round(n) - 1)
  return [even(fw * scale), even(fh * scale)]
}

const crop = `format=rgba,crop=${fw}:${fh}:${x0}:${y0}`
mkdirSync(join(root, 'public', 'brand'), { recursive: true })

// header mask: white flower with alpha, centred in a transparent 256 square
{
  const S = 256
  const [lw, lh] = fit(S, S * 0.94)
  ffmpeg([
    '-i', source, '-f', 'lavfi', '-i', `color=c=black@0:s=${S}x${S},format=rgba`,
    '-filter_complex', `[0:v]${crop},geq=r='255':g='255':b='255':${KEY},scale=${lw}:${lh}:flags=lanczos[l];[1:v][l]overlay=${(S - lw) / 2}:${(S - lh) / 2}:format=auto`,
    '-frames:v', '1', join(root, 'public', 'brand', 'lotus.png'),
  ])
}

// favicons: champagne flower centred on espresso. Small icons get a bigger flower so it reads in a tab.
for (const [S, share] of [[32, 0.84], [180, 0.66], [512, 0.66]]) {
  const [lw, lh] = fit(S, S * share)
  ffmpeg([
    // RGB throughout: in ffmpeg's default video format (yuv420) overlay positions snap to even pixels,
    // which shifted the flower 1px off-centre.
    '-i', source, '-f', 'lavfi', '-i', `color=c=${ESPRESSO}:s=${S}x${S},format=rgba`,
    '-filter_complex', `[0:v]${crop},geq=r='247':g='242':b='234':${KEY},scale=${lw}:${lh}:flags=lanczos[l];[1:v][l]overlay=${(S - lw) / 2}:${(S - lh) / 2}:format=rgb,format=rgb24`,
    '-frames:v', '1', join(root, 'public', `icon-${S}.png`),
  ])
}
console.log('Wrote public/brand/lotus.png and public/icon-32.png, icon-180.png, icon-512.png')
