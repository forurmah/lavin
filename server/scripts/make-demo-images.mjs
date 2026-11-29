// Generates calm SVG still-lifes for the demo catalog: one bottle per product, drawn from the
// bottle descriptions in docs/CONTENT.md, on the image-token background. Three files per product:
//   <slug>-1.svg  the whole bottle (4:5)
//   <slug>-2.svg  a closer crop of the cap (4:5)
//   <slug>-3.svg  a close-up of the label and glass (4:5)
// Run: node server/scripts/make-demo-images.mjs
// Replace with real photos later: put them in server/uploads/ and update product_images.

import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'uploads', 'demo')

const CAP = {
  black: ['#3A3330', '#141110'],
  silver: ['#EEEDEA', '#9DA1A5'],
  gold: ['#E3C88A', '#A8873F'],
  purple: ['#9C80BC', '#5E4580'],
  green: ['#8BB083', '#4C7346'],
  blue: ['#7F9ACB', '#3A5487'],
}

/** shape: tall | cube | cylinder | rollon | oval */
const products = [
  { slug: 'bailando-savagio', shape: 'cylinder', glass: ['#D9DCDF', '#9EA3A8'], cap: 'black', text: 'SAVAGIO', ink: '#2A2A2A' },
  { slug: 'bailando-zhivago', shape: 'cube', glass: ['#2B2B30', '#121215'], cap: 'black', text: 'ZHIVAGO', ink: '#5B86C9' },
  { slug: 'bailando-bentony-intense', shape: 'tall', glass: ['#E4E0D8', '#151515'], cap: 'black', ring: 'silver', text: 'BENTONY', ink: '#F2EFEA' },
  { slug: 'bailando-crystalino', shape: 'cube', glass: ['#7A2230', '#3F0E17'], cap: 'black', ring: 'gold', text: 'CRYSTALINO', ink: '#D9B56B' },
  { slug: 'bailando-eros', shape: 'tall', glass: ['#5B8BD0', '#24498A'], cap: 'black', text: 'EROS', ink: '#EEF2F8' },
  { slug: 'bailando-montana-legendo', shape: 'tall', glass: ['#3A3A3A', '#1A1A1A'], cap: 'black', ring: 'silver', text: 'LEGENDO', ink: '#C9CCCF' },
  { slug: 'bailando-ch-man', shape: 'tall', glass: ['#333030', '#161414'], cap: 'black', label: 'white-red', text: 'CH MAN', ink: '#1C1410' },
  { slug: 'bailando-in-black', shape: 'tall', glass: ['#2E2B2A', '#121010'], cap: 'gold', shoulder: 'gold', text: 'IN BLACK', ink: '#D9BC7C' },
  { slug: 'bailando-good-girlo', shape: 'oval', glass: ['#2F2C2E', '#141213'], cap: 'black', ring: 'gold', text: 'GOOD GIRLO', ink: '#D9BC7C' },
  { slug: 'bailando-paradise-roll-on', shape: 'rollon', glass: ['#F4F0F6', '#D9D1E0'], cap: 'purple', text: 'PARADISE', ink: '#5E4580' },
  { slug: 'bailando-summer-scent-roll-on', shape: 'rollon', glass: ['#F2F5EF', '#D5DECF'], cap: 'green', text: 'SUMMER', ink: '#4C7346' },
  { slug: 'bailando-night-code-roll-on', shape: 'rollon', glass: ['#EEF1F7', '#CDD5E6'], cap: 'blue', text: 'NIGHT CODE', ink: '#3A5487' },
  { slug: 'chevignon-best-of', shape: 'tall', glass: ['#F4F3EF', '#D9D7D0'], cap: 'silver', label: 'blue', text: 'BEST OF', ink: '#F4F3EF' },
  { slug: 'chevignon-togs-unlimited', shape: 'tall', glass: ['#B57434', '#6E3C15'], cap: 'silver', mark: '#F4EFE6', text: 'TOGS', ink: '#F4EFE6' },
  { slug: 'chevignon-togs-unlimited-white', shape: 'tall', glass: ['#FAF8F4', '#DEDAD2'], cap: 'silver', mark: '#7A2230', text: 'TOGS', ink: '#7A2230' },
  { slug: 'chevignon-togs-original-green', shape: 'tall', glass: ['#3D6A49', '#1A3322'], cap: 'silver', text: 'ORIGINAL', ink: '#E7EFE6' },
  { slug: 'chevignon-togs-original-burgundy', shape: 'tall', glass: ['#7E2A36', '#3D0F18'], cap: 'silver', text: 'ORIGINAL', ink: '#F1E4E0' },
  { slug: 'chevignon-togs-original-blue', shape: 'tall', glass: ['#2E4170', '#141E38'], cap: 'silver', text: 'ORIGINAL', ink: '#E3E8F2' },
]

/** Body and cap geometry per shape, centred on x = 400, standing on y = 820. */
function geometry(shape) {
  switch (shape) {
    case 'cube':
      return { bw: 300, bh: 300, brx: 6, nw: 72, nh: 22, cw: 124, ch: 92, crx: 4 }
    case 'cylinder':
      return { bw: 210, bh: 420, brx: 26, nw: 70, nh: 18, cw: 132, ch: 150, crx: 10 }
    case 'rollon':
      return { bw: 150, bh: 350, brx: 34, nw: 0, nh: 0, cw: 162, ch: 170, crx: 70 }
    case 'oval':
      return { bw: 250, bh: 380, brx: 60, nw: 64, nh: 22, cw: 150, ch: 116, crx: 75 }
    default:
      return { bw: 260, bh: 390, brx: 14, nw: 70, nh: 26, cw: 112, ch: 112, crx: 6 }
  }
}

function bottle(p) {
  const g = geometry(p.shape)
  const floor = 820
  const bx = 400 - g.bw / 2
  const by = floor - g.bh
  const nx = 400 - g.nw / 2
  const ny = by - g.nh
  const cx = 400 - g.cw / 2
  const cy = ny - g.ch
  const [capA, capB] = CAP[p.cap]
  const parts = []

  parts.push(`<rect x="${bx}" y="${by}" width="${g.bw}" height="${g.bh}" rx="${g.brx}" fill="url(#glass)"/>`)
  // soft highlight down one side of the glass
  parts.push(`<rect x="${bx + g.bw * 0.12}" y="${by + 18}" width="${g.bw * 0.09}" height="${g.bh - 36}" rx="${g.bw * 0.045}" fill="#FFFFFF" opacity="0.16"/>`)
  parts.push(`<rect x="${bx}" y="${by}" width="${g.bw}" height="${g.bh}" rx="${g.brx}" fill="none" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2"/>`)

  if (p.shoulder) {
    const [a, b] = CAP[p.shoulder]
    parts.push(`<rect x="${bx}" y="${by}" width="${g.bw}" height="44" rx="${g.brx}" fill="url(#shoulder)"/>`)
    parts.push(`<linearGradient id="shoulder" x1="0" x2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`)
  }

  const labelY = by + g.bh * 0.52
  if (p.label === 'white-red') {
    parts.push(`<rect x="${400 - g.bw * 0.32}" y="${labelY - 46}" width="${g.bw * 0.64}" height="92" fill="#F7F2EA" stroke="#A3302A" stroke-width="5"/>`)
  } else if (p.label === 'blue') {
    parts.push(`<rect x="${400 - g.bw * 0.34}" y="${labelY - 40}" width="${g.bw * 0.68}" height="80" fill="#3D5A8A"/>`)
  }
  if (p.mark) {
    // a small, plain bird mark — a nod to the bottle, not a copy of a logo
    parts.push(`<ellipse cx="${400 - 4}" cy="${labelY - 58}" rx="17" ry="11" fill="${p.mark}"/><circle cx="${400 + 14}" cy="${labelY - 70}" r="7" fill="${p.mark}"/>`)
  }
  const size = p.text.length > 8 ? 19 : 22
  parts.push(`<text x="400" y="${labelY + 8}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="${size}" letter-spacing="6" fill="${p.ink}">${p.text}</text>`)

  if (g.nh > 0) parts.push(`<rect x="${nx}" y="${ny}" width="${g.nw}" height="${g.nh + 2}" fill="${capB}" opacity="0.85"/>`)
  parts.push(`<rect x="${cx}" y="${cy}" width="${g.cw}" height="${g.ch}" rx="${g.crx}" fill="url(#cap)"/>`)
  parts.push(`<rect x="${cx + g.cw * 0.14}" y="${cy + 10}" width="${g.cw * 0.1}" height="${g.ch - 20}" rx="${g.cw * 0.05}" fill="#FFFFFF" opacity="0.18"/>`)
  if (p.ring) {
    const [a] = CAP[p.ring]
    parts.push(`<rect x="${cx}" y="${cy + g.ch - 14}" width="${g.cw}" height="8" fill="${a}"/>`)
  }

  const defs = `
    <radialGradient id="glow" cx="50%" cy="46%" r="62%">
      <stop offset="0" stop-color="#F6EFE3"/><stop offset="0.6" stop-color="#EDE3D3"/><stop offset="1" stop-color="#E8DDCB"/>
    </radialGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${p.glass[0]}"/><stop offset="1" stop-color="${p.glass[1]}"/>
    </linearGradient>
    <linearGradient id="cap" x1="0" x2="1">
      <stop offset="0" stop-color="${capA}"/><stop offset="1" stop-color="${capB}"/>
    </linearGradient>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>`

  return { body: parts.join('\n    '), defs, capTop: cy, floor, labelY }
}

function svg(p, viewBox) {
  const b = bottle(p)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="800" height="1000">
  <defs>${b.defs}
  </defs>
  <rect x="-200" y="-200" width="1200" height="1400" fill="url(#glow)"/>
  <ellipse cx="400" cy="${b.floor + 6}" rx="190" ry="20" fill="#1C1410" opacity="0.12" filter="url(#soft)"/>
  <g>
    ${b.body}
  </g>
</svg>
`
}

mkdirSync(outDir, { recursive: true })
for (const p of products) {
  const b = bottle(p)
  writeFileSync(join(outDir, `${p.slug}-1.svg`), svg(p, '0 0 800 1000'))
  // closer crop: 440 × 550 keeps the 4:5 ratio, starting just above the cap
  const top = Math.max(0, b.capTop - 70)
  writeFileSync(join(outDir, `${p.slug}-2.svg`), svg(p, `180 ${top} 440 550`))
  // label close-up: 360 × 450, centred on the label
  writeFileSync(join(outDir, `${p.slug}-3.svg`), svg(p, `220 ${Math.round(b.labelY - 225)} 360 450`))
}
console.log(`Wrote ${products.length * 3} images to ${outDir}`)
