# Lavin v1 — 12-day roadmap (own MySQL + Express API)

Day 1 done: Sat 28 Nov · Launch: Wed 9 Dec 2026
Writing your own API instead of using Supabase adds about two days. The dates below already include that.

## Every session (the loop)
1. `/clear` so old context doesn't confuse Claude Code.
2. **Alt+M** (or Shift+Tab) until the bottom line says `⏸ plan mode on`.
3. Paste the day's prompt. Read the plan. Refuse it if it's bigger than the prompt or adds libraries.
4. Build → check at 375px and 1280px → ask *"explain each file you changed in 2 sentences"*.
5. `!git add -A` and `!git commit -m "..."`, then push.
6. Tick the boxes here and write 3 sentences in `docs/LOG.md`.

Model: **Sonnet** for normal work. Switch to Opus (`/model`) only for the luxury review on Day 9 or a bug
Sonnet can't solve after two tries.

---

## Day 1 · Sat 28 Nov ✅ foundation
- [x] Vite + React 19 + TS strict, Tailwind tokens, self-hosted Vazirmatn, RTL, routes, Vitest
- [ ] Update the Stack line in CLAUDE.md (done for you in this version — just keep this file)
- [ ] Commit and push to GitHub

## Day 2 · Sun 29 Nov (today) · shared components + the database
- [ ] Prompt:
  > Build Header (luxe variant from docs/design/Header.dc.html), Footer (docs/design/Footer.dc.html) and Button (primary, ghost, link; renders as a or button). Put Header and Footer in Layout.tsx. Header takes bagCount as a prop for now. Mobile-first: the nav scrolls horizontally on phones. Keep the skip-to-content link and aria-current on the active page. Plan first.
- [ ] In HeidiSQL: run `db/schema.sql`, then `db/seed.sql` (steps in `docs/BACKEND.md`)
- [ ] Create the `lavin_app` MySQL user and write `server/.env` (the SQL is in `docs/BACKEND.md`)
- [ ] **Send the owner `docs/CONTENT.md` today.** Her photos and prices are the real deadline.

## Day 3 · Mon 30 Nov · the API
- [ ] Prompt:
  > Read docs/BACKEND.md. Create the server/ workspace: Express + TypeScript, mysql2/promise pool reading server/.env, zod validation, CORS for localhost:5173, static /uploads, a JSON error handler, and GET /api/health. Then implement GET /api/products and GET /api/products/:slug exactly as the contract in docs/BACKEND.md describes. Parameterised queries only, no N+1. Add a .env.example and a server/README. Plan first.
- [ ] Prompt:
  > Add the Vite proxy for /api and /uploads to port 4000, and integration tests for both endpoints (filters, unknown slug → 404, bad category → 400).
- [ ] Check it yourself: open `http://localhost:4000/api/products` in the browser and see your 3 test products.
- [ ] ⚠️ **Today, not on Day 11:** check your hosting can run Node + MySQL (see the end of `docs/BACKEND.md`).
      If it can't, you need to know now, not the day before launch.

## Day 4 · Tue 1 Dec · frontend data layer + Category page
- [ ] Prompt:
  > Create src/lib/api.ts (a typed fetch wrapper returning the shapes in docs/BACKEND.md), src/types/product.ts matching server/src/types.ts, and a useAsync hook returning {data, loading, error}. Add src/lib/format.ts with toFaDigits and formatToman plus unit tests. Plan first.
- [ ] Prompt:
  > Build the Category page from docs/design/Category.dc.html at /shop/:category using real API data. Department tabs and subcategory chips, filters kept in the URL (?sub=women), ProductCard and Chip components, skeleton loading, empty state, error state with retry, product count.

## Day 5 · Wed 2 Dec · Product page
- [ ] Prompt:
  > Build the Product page from docs/design/Product.dc.html at /product/:slug. Components: ImageGallery (swipeable on phones with Embla), VariantPicker (size buttons for perfume, round shade swatches for makeup), QtyStepper, Accordion using native details/summary. Price line, breadcrumb, 404 on an unknown slug. "Add to bag" just logs for now.

## Day 6 · Thu 3 Dec · the bag (core feature)
- [ ] Prompt:
  > Implement the bag: BagContext with add/remove/setQty/clear, persisted to localStorage inside try/catch. Wire "Add to bag" and the header count. Write buildOrderMessage(items, name, city) in src/lib/order.ts — tests FIRST, then the function. Then build the Bag page from docs/design/Bag.dc.html: copy the message and open the Instagram DM, with a selectable fallback if copying fails.
- [ ] Prompt:
  > Add the Ordering page from docs/design/HowOrdering.dc.html, shortened to the three steps.

## Day 7 · Fri 4 Dec · Home + static pages
- [ ] Prompt:
  > Build the Home page from docs/design/Main.dc.html using featured products from the API. Photos only, no video. Lazy-load everything below the fold.
- [ ] Prompt:
  > Build About, Contact and NotFound from their design files. Every shop fact comes from src/lib/shop.ts.

## Day 8 · Sat 5 Dec · test + owner preview
- [ ] Prompt:
  > Review the whole app as a senior frontend engineer: accessibility, RTL bugs, mobile layout at 375px, image sizes, TypeScript issues, missing loading/error states, and any SQL or API weakness. List the problems by priority. Don't fix anything yet.
- [ ] Fix the top 5.
- [ ] Test on 2 real phones **inside Instagram's in-app browser** (DM yourself the dev URL over your local network).
- [ ] Send the owner a preview and ask: what's confusing? what's missing? would your customers use it?

## Day 9 · Sun 6 Dec · luxury pass 1 (switch to Opus for the review)
- [ ] Prompt:
  > Act as creative director for a luxury perfume house. Review every page against the "Luxury bar" in CLAUDE.md and the design files. List the 10 changes that would most raise the feeling of luxury. Don't code yet.
- [ ] Prompt:
  > Implement items 1–5: slow section reveals and page transitions with Motion, image fade-in on load, 1.03 hover zoom on cards. Everything off under prefers-reduced-motion, and no layout shift.

## Day 10 · Dec 7 · luxury pass 2
- [ ] Implement items 6–10 from yesterday's list
- [ ] Spacing and type audit on every page, by hand, against the design
- [ ] Resize and rename the owner's real photos, add them to `server/uploads/`, insert the rows
- [ ] Persian copy pass: short, calm, no exclamation marks

## Day 11 · Tue 8 Dec · go live
- [ ] Create the MySQL database on the host, run `db/schema.sql` there, insert the real products
- [ ] Deploy the API, set the env vars on the host, upload the photos
- [ ] Deploy the frontend, point it at the API's address
- [ ] **Test without a VPN** on mobile data, not just wi-fi
- [ ] SPA rewrite rule, so a hard refresh on `/bag` works

## Day 12 · Wed 9 Dec · launch
- [ ] Fix the owner's Day 8 feedback
- [ ] Prompt:
  > Add SEO basics: Persian title and description per page, an Open Graph image for Instagram and Telegram, favicon, robots.txt. Then report bundle size and the three biggest speed wins.
- [ ] README with screenshots, the stack, and what you learned (draft with Claude, rewrite in your words)
- [ ] 🚀 Final deploy. The owner puts the link in the Instagram bio.

---

## Deliberately after launch (v2)
1. **Perfume finder** (`/finder`) — your best feature, but it needs real products tagged with moods first.
2. **Admin panel** — now a bigger job: hand-written login (hashed passwords + sessions), product form, photo upload.
3. Brands page · browse by notes · product videos · analytics.

## If you fall behind
Cut in this order: Day 10 polish item 6–10 → the Ordering page (fold it into the Bag page) → the About page.
**Never cut** Day 8's phone testing or Day 11's no-VPN test. A site that breaks on an Iranian phone is not launched.
