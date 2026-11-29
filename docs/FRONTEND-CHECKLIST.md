# Lavin — full frontend checklist

Tick an item only when its **Done when** line is true.
Order matters: each block uses the one before it.

Legend: `✅` finished · `⬜` not started

---

## 0 · Foundation ✅ (Day 1, done)

- [x] Vite + React + TypeScript (strict), Tailwind v4 with all 12 color tokens
- [x] Self-hosted Vazirmatn variable font, preloaded
- [x] `<html lang="fa" dir="rtl">`
- [x] Routes with an empty page each, 404 for unknown paths
- [x] Vitest + 9 route tests, `src/lib/shop.ts`, `src/types/product.ts`

**Done when:** `npm run build`, `npm test`, `npm run lint` all pass. ✅

- [ ] Fix the CLAUDE.md "Stack" line: React 19, TypeScript 7, React Router 8, oxlint
- [ ] Commit + push to GitHub, connect Vercel/Netlify, open the live URL on your phone

---

## 1 · Shared components (build once, used everywhere)

- [ ] **Header** (luxe variant) — dark top bar, centered logo, nav, bag count, Instagram icon
      · nav scrolls sideways on phones · skip-to-content link · active page marked with `aria-current`
- [ ] **Footer** — big brass logo, address, links, phone, "no online payment" line
- [ ] **Button** — `primary` (espresso), `ghost` (outline), `link` (underline); renders as `<a>` or `<button>`
- [ ] **Container** — `max-w-[1280px]`, padding `px-5` on phone → `px-20` on desktop
- [ ] **ImagePlaceholder / Img** — image token background, fixed aspect ratio, fade-in on load, `srcset` + lazy
- [ ] **Skeleton** — surface-colored loading block (never a spinner)
- [ ] **EmptyState** — icon/line + message + one action
- [ ] **ErrorState** — calm Persian message + "try again" button
- [ ] **Chip** — filter button, on/off states, `aria-pressed`
- [ ] **QtyStepper** — +/− with 44px targets, 1–9, `aria-live` on the number
- [ ] **Accordion** — native `<details>/<summary>`, + rotates to × when open
- [ ] **SectionReveal** — fade + 12px rise when it enters the viewport, off under reduced motion

**Done when:** Header + Footer sit in `Layout.tsx`, every page shows them, and all of it looks right at 375px.

---

## 2 · Database + API (new: this replaces Supabase)

Read `docs/BACKEND.md` first. Full rules and the API contract are there.

**Database (HeidiSQL)**
- [ ] `db/schema.sql` run — `lavin` database with `products`, `variants`, `product_images`
- [ ] `db/seed.sql` run — 3 test products visible in HeidiSQL
- [ ] `lavin_app` MySQL user created (not `root`) with only SELECT/INSERT/UPDATE/DELETE on `lavin`
- [ ] `server/.env` written · `server/.env.example` committed · `.env` **in `.gitignore`**

**API (`server/`)**
- [ ] Express + TypeScript + `mysql2/promise` pool, `GET /api/health` returns `{ok:true}`
- [ ] `GET /api/products` with `category`, `sub`, `mood`, `featured`, `limit` — validated against a whitelist
- [ ] `GET /api/products/:slug` with variants + images, 404 on unknown slug
- [ ] Static `/uploads` serving `server/uploads/`
- [ ] Every query parameterised (`?`), zero string-built SQL
- [ ] No N+1: the list endpoint runs 1–2 queries, not one per product
- [ ] JSON error handler: 400 / 404 / 500, no SQL text or stack traces in responses
- [ ] Integration tests: filters work, bad category → 400, unknown slug → 404

**Frontend data layer**
- [ ] Vite proxy: `/api` and `/uploads` → `http://localhost:4000`
- [ ] `src/lib/api.ts` — typed fetch wrapper, one place that handles non-200 responses
- [ ] `src/types/product.ts` matches `server/src/types.ts` exactly
- [ ] `src/lib/format.ts` — `toFaDigits()`, `formatToman()` **+ unit tests**
- [ ] `useAsync` hook returning `{data, loading, error}`

**Done when:** `http://localhost:4000/api/products` shows your 3 test products, and a page in the
site renders them with no `any` in the code.

## 3 · Pages

### Category `/shop/:category`
- [ ] Title + intro per department, breadcrumb
- [ ] Department tabs (perfume / makeup / accessory) + subcategory chips
- [ ] Filters live in the URL (`?sub=women`) so links can be shared
- [ ] Product grid: 2 columns on phone, 3–4 on desktop
- [ ] Loading skeletons · empty state · error state · product count

### Product `/product/:slug`
- [ ] Gallery: main 4:5 image + thumbnails; swipeable on phones
- [ ] `VariantPicker`: size buttons (perfume) or round shade swatches (makeup)
- [ ] Qty + "Add to bag" (wired in block 4)
- [ ] Price line + "confirmed when you send the bag"
- [ ] 3 accordions: notes / authenticity / shipping
- [ ] Unknown slug → 404

### Home `/`
- [ ] Hero: big weight-200 heading, one calm image, one primary action
- [ ] Three category cards
- [ ] 6 featured products from the API
- [ ] "Find your perfume" strip linking to `/finder`
- [ ] Store section: address + photo + link to About

### Bag `/bag`
- [ ] Item list: image, brand, name, variant, qty stepper, remove
- [ ] Name + city inputs
- [ ] Live message preview box
- [ ] "Copy message and open DM" button
- [ ] Empty state with a link back to the shop

### Static pages
- [ ] Ordering `/ordering` — the 3 steps, short
- [ ] About `/about` — story, promises, photos
- [ ] Contact `/contact` — Instagram / phone / Telegram rows, map, hours
- [ ] NotFound `*` — calm 404 with a link home

### Finder `/finder` — moved to v2, after launch
- [ ] 5 steps with progress bar, back/next, keyboard usable
- [ ] `src/lib/finder.ts` matching logic **+ tests**
- [ ] Result: mood + notes + 3 real matching perfumes (v2 — after launch)
- [ ] Copy-and-DM the answers · "start again"

**Done when:** every route renders real content and nothing is left as `[placeholder]` except phone/hours.

---

## 4 · Order flow (the core feature)

- [ ] `BagContext`: `add`, `remove`, `setQty`, `clear`, `count`, `items`
- [ ] Saved to `localStorage`, every read/write in `try/catch`, survives refresh
- [ ] `buildOrderMessage(items, name, city)` in `src/lib/order.ts` — **tests written first**
- [ ] Copy with `navigator.clipboard`, then open `ig.me/m/lavin_gallery__`
- [ ] If copying fails: show the selectable text + "copy it by hand" message
- [ ] Header count updates the moment something is added

**Done when:** on a real phone, inside **Instagram's in-app browser**, you can add 2 products and the DM opens with the text ready.

---

## 5 · Luxury pass (the part that decides how the site feels)

- [ ] Spacing audit: section padding 96–140px desktop / 64–96px phone, nothing crowded
- [ ] Type audit: max 3 sizes per section, body `leading-[2]`, headings weight 200 + 600 mixed
- [ ] All product images same crop, same background, same light
- [ ] Motion: 400–700ms ease-out, section reveals, page transitions, 1.03 image hover zoom
- [ ] `prefers-reduced-motion` turns every animation off
- [ ] No layout shift when images load (width/height or aspect-ratio on every image)
- [ ] Copy pass: short, calm Persian, no exclamation marks
- [ ] Hover + focus states on every clickable thing, no default browser blue anywhere

**Done when:** you put the site next to the design canvas and the difference is hard to see.

---

## 6 · Quality gates (run before you call the frontend finished)

- [ ] `npm run build` — no TypeScript errors
- [ ] `npm test` — all green (format, order, finder at minimum)
- [ ] `npm run lint` — clean
- [ ] Keyboard only: Tab through every page, visible focus ring, nothing unreachable
- [ ] Phone check at 375px: no horizontal scroll on any page
- [ ] Real phone check in **Instagram's in-app browser**: Home → Category → Product → Bag → DM
- [ ] Lighthouse mobile: Performance ≥ 85, Accessibility ≥ 95
- [ ] Persian digits everywhere a number is shown to a customer
- [ ] RTL check: no `left`/`right` in the code, only logical properties
- [ ] Every data view tested with: data / empty / error / slow network (DevTools throttling)

---

## 7 · Launch

- [ ] SEO: Persian title + description per page, Open Graph image, favicon, `robots.txt`
- [ ] SPA rewrite rule on the host (so `/bag` works on a hard refresh)
- [ ] Host confirmed to run **Node + MySQL** (checked on Day 3, not launch day)
- [ ] Database created on the host, `schema.sql` run there, real products inserted
- [ ] API deployed, env vars set on the host, photos uploaded to `server/uploads/`
- [ ] `server/.env` **not** in the repo
- [ ] Tested **without a VPN**, on mobile data
- [ ] README with screenshots, stack, what you learned
- [ ] Owner's feedback from the Day 7 preview is handled
- [ ] 🚀 Live link in the Instagram bio

---

## After launch (v2)
Perfume finder `/finder` · admin panel (hand-written login: hashed passwords + sessions, product form,
photo upload) · Brands page · browse by notes · product videos · analytics.
