# Lavin Gallery website

Lavin Gallery (لاوین گالری) is a perfume, makeup and beauty-accessories shop in Rasht, Iran.
Customers browse on their phone (mostly coming from Instagram, inside Instagram's in-app browser),
add products to a bag, and send the bag as a copied message in an Instagram DM.
**No online payment, no customer accounts.** The store confirms price and stock in the DM.

**The #1 goal is a site that feels like a luxury perfume house** (think Aurel, Le Labo, Byredo, Diptyque),
not a generic shop. Quality of feel beats number of features. When in doubt, choose restraint:
more whitespace, fewer elements, slower and softer motion.
I'm a frontend developer; explain big decisions briefly, but optimize for the result.

## Luxury bar (check every page against this)
- **Photography leads.** Large, calm product images on the image token background, consistent crop (4:5),
  never stretched or pixelated. Use `<img>` with `srcset`, WebP, and a soft fade-in on load.
- **Typography carries the brand.** Big weight-200 headings, generous line-height (body 2.0), wide letter-spacing
  only on small Latin labels like "LAVIN GALLERY". Never more than 3 text sizes in one section.
- **Space.** Section padding 96–140px on desktop, 64–96px on phone. Don't fill empty space.
- **Motion is slow and subtle:** 400–700ms, ease-out, small fades and 8–16px rises when sections enter the viewport,
  image zoom of max 1.03 on hover, smooth page transitions. Nothing bounces, spins or flashes.
  All motion off under `prefers-reduced-motion`.
- **Details:** thin 1px brass/line dividers, consistent icon stroke (1.2–1.3), no default browser blue,
  no layout shift when images load, custom focus ring, real empty and loading states that look designed
  (skeletons in the surface color, not spinners).
- **Speed is part of luxury:** first view under ~2s on mobile, fonts preloaded, images lazy below the fold.
- **Copy:** short, calm, confident Persian. No exclamation marks, no "!!! تخفیف ویژه" style.

## Stack
- Vite + React 18 + TypeScript (strict mode)
- Tailwind CSS v4 (tokens defined with `@theme` in `src/index.css`)
- React Router
- Supabase (Postgres, Storage, Auth) via `@supabase/supabase-js`
- Vitest + React Testing Library for tests
- Motion (`motion` package, formerly Framer Motion) for animations and page transitions
- Embla Carousel for the product image gallery on phones
- Ask me before adding any other library.

## Folder structure
- `src/pages/` one file per route
- `src/components/` small, typed, reusable components
- `src/lib/` Supabase client, data functions, pure helpers (formatting, order message)
- `src/types/` shared TypeScript types
- `docs/design/` the approved design (reference only, never import from it)

## Design reference
`docs/design/*.dc.html` are the approved designs, one file per page. Read `docs/design/README.md` first.
Match layout, spacing, typography and colors closely, but write clean React + Tailwind,
not a copy of the inline styles.

## Design rules
- Persian only, RTL: `<html lang="fa" dir="rtl">`. Use logical properties (`ms-`, `me-`, `ps-`, `pe-`, `start`, `end`), never `left`/`right`.
- Font: **Vazirmatn only**, self-hosted (the `vazirmatn` npm package or local files). No Google Fonts.
  Headings mix weight 600 and weight 200 in one line instead of using a serif.
- Mobile-first: design at 375px, then scale up. Desktop max width 1280px.
- Sharp corners (no border radius), except pills (bag count) and shade swatches.
- Gradients only for soft "light" glows, never on buttons or cards. No saturated colors.
- Primary button: espresso background, champagne text, hover cognac-light. Secondary links: text with underline.
- Accessibility: real `<button>`/`<a>`/`<label>`, touch targets ≥ 44px, visible focus ring (2px cognac),
  `aria-label` on icon-only buttons, respect `prefers-reduced-motion`.
- Numbers shown to users use Persian digits. Prices in toman, formatted with `Intl.NumberFormat('fa-IR')`.

## Color tokens
| Token | Hex | Use |
|---|---|---|
| champagne | #F7F2EA | page background, text on dark |
| surface | #EFE7DA | panels, bars, input background |
| image | #E8DDCB | image placeholder background |
| line | #DDD0BC | thin dividers |
| line-strong | #CDBDA5 | input and chip borders |
| espresso | #1C1410 | main text, primary button |
| text-2 | #54463B | body text |
| text-3 | #6C5B4C | labels, captions |
| cognac | #7A4024 | text accent, focus ring |
| cognac-light | #8A4B2A | button hover |
| brass | #C9AE80 | footer logo, details on dark |
| footer | #17100C | footer background |

## Shop facts
- Instagram DM: https://ig.me/m/lavin_gallery__ (handle @lavin_gallery__)
- Telegram: https://t.me/Lavin_Gallry
- Address: رشت، بلوار دیلمان، شهرک بهشتی، روبروی گلستان دو
- Phone and opening hours: not known yet. Keep them as `[PHONE]` / `[HOURS]` in `src/lib/shop.ts`.
- All shop facts live in one file: `src/lib/shop.ts`.

## Data model (Supabase)
- `products`: id, slug (unique), brand, name, category ('perfume' | 'makeup' | 'accessory'),
  subcategory (e.g. women/men/unisex or face/lips/eyes), mood ('fresh' | 'floral' | 'sweet' | 'warm' | 'woody' | null),
  notes_top, notes_mid, notes_base, description, featured, in_stock, created_at
- `variants`: id, product_id, label (e.g. "۱۰۰ میل" or "رنگ ۰۳ · شنی"), shade_hex (nullable), price_toman, in_stock
- `product_images`: id, product_id, url, sort_order
- Row Level Security: anyone can read; only an authenticated admin can insert, update or delete.

## Order flow (core feature)
- Bag state lives in React context and is saved to `localStorage` (wrap reads/writes in try/catch).
- `buildOrderMessage(items, name, city)` in `src/lib/order.ts` is a **pure function with unit tests**.
- "Send" button: copy the message with `navigator.clipboard.writeText`, then open the Instagram DM.
  If copying fails, show the message in a selectable box and tell the user to copy it by hand.

## Code rules
- Every data view handles loading, empty and error states.
- No `any`. Types for every component's props.
- Small components (< ~150 lines). Extract when a file grows.
- Run `npm run build` and `npm test` before saying a task is done.

## How we work together
- One feature per session. Make a plan first and wait for my OK before writing code.
- After building UI, check it at 375px and 1280px and compare against the design file and the Luxury bar.
  Tell me honestly where it falls short.
- After a feature: a short list of changed files and a suggested commit message (`feat:`, `fix:`, `chore:`).
