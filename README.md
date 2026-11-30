<div dir="rtl" align="center">

# لاوین گالری

</div>

<p align="center">
  <strong>Lavin Gallery</strong> — the website of a perfume, makeup and beauty-accessories shop in Rasht, Iran.<br>
  A calm, Persian-first storefront where customers build a bag and send it as an Instagram DM. No online payment, no accounts.
</p>

<p align="center">
  React 19 · TypeScript 7 (strict) · Tailwind CSS 4 · React Router 8 · Express 5 · MySQL
</p>

![Home page: the bottle film with the heading in the warm light beside it](docs/screenshots/home.webp)

| Category page | Product (phone) | Bag (phone) |
|---|---|---|
| ![Perfume category with quiet text filters and counts](docs/screenshots/category.webp) | ![Product page with size, quantity, add to bag and price inquiry](docs/screenshots/product-phone.webp) | ![Bag with two products and the DM message preview with product codes](docs/screenshots/bag-phone.webp) |

---

## Why it exists

Most of the shop's customers arrive from Instagram, on their phone, inside Instagram's in-app browser.
Prices and stock change often, so the owner confirms every order personally in the DM.
The site is built around that reality instead of a classic checkout:

1. **Browse** — perfumes, makeup and accessories, filtered by gender and by *mood* (fresh, floral, sweet, warm, woody).
2. **Bag** — choose a size or shade and a quantity; the bag survives a refresh.
3. **Send** — one tap copies a ready-made Persian message (every line carries a product code like `LV-13`)
   and opens the shop's Instagram DM. The customer pastes and sends; the shop confirms price and stock.

Prices are deliberately not shown — that is the owner's decision. Each product page offers a one-tap
«استعلام قیمت» that copies `سلام، قیمت LV-13 · Best of Chevignon؟` and opens the DM.

## Features

- **Order flow built for Instagram** — copy-then-open-DM. When the Clipboard API is unavailable (plain-http
  previews, some in-app browsers) it falls back to the older copy command, and only if both fail does it show
  the message as selectable text to copy by hand. The DM is only opened after a
  successful copy.
- **Persian and right-to-left throughout** — `lang="fa" dir="rtl"`, logical CSS properties only, Persian digits,
  self-hosted Vazirmatn variable font (one 111 KB file for weights 200–700, preloaded).
- **Shareable filters** — category filters live in the URL (`/shop/perfume?sub=men&mood=fresh`); counts are
  faceted and options with no products are hidden, so a filter never leads to an empty page.
- **Designed states everywhere** — skeletons in the surface colour while loading, calm empty and error states
  with a next step, a 404 page in the brand's voice.
- **Restrained motion** — slow section reveals, page fades, image fade-in and a 1.03 hover zoom; all of it off
  under `prefers-reduced-motion`. The hero film is muted, inline, has a pause button and shows a still poster
  when motion is reduced.
- **Accessible by default** — real buttons and links, 44 px touch targets, a cognac focus ring (brass on dark
  sections), skip link, `aria-current` on navigation, spoken names for filters («مردانه، ۱۰ محصول»).

## Architecture

MySQL is the single source of truth, but the live site does not depend on it:

```mermaid
flowchart LR
  db[(MySQL<br/>products · variants · images)] --> api[Express API<br/>server/]
  api -. same SQL functions .-> export[npm run export]
  export --> json[src/data/catalog.json<br/>+ public/uploads/]
  json --> build[npm run build]
  build --> dist[dist/<br/>static files]
  dist --> host[Any static host]
```

- **`server/`** — Express 5 + `mysql2/promise`, no ORM. Every query uses placeholders; query parameters are
  validated with zod before they reach SQL; the product list is a single query (no N+1); errors are JSON
  (400 / 404 / 500) and never leak SQL. Contract: [`docs/BACKEND.md`](docs/BACKEND.md).
- **Static catalog** — `npm run export` reads products through the API's own SQL functions and writes them into
  the frontend. The built site is plain files: no database or server can be down when a customer opens it.
  `src/lib/api.ts` keeps the API's function names and shapes, so going back to a live API (for the planned
  admin panel) means changing one file. The frontend types are checked against `server/src/types.ts` at build time.

## Getting started

**Requirements:** Node.js 24, MySQL 8 or MariaDB (e.g. XAMPP), and ffmpeg for the photo scripts.

```bash
npm install
npm run dev            # http://localhost:5173 — the product data is already built in
```

The product data (`src/data/catalog.json`) is in git, but the **product photos are not** (they're the shop's own
images, kept out of a public repository). On a fresh clone the pages work and the image boxes stay empty, and
the photo check in `npm test` fails until the photos are in place. To add them, and to change products, set up
the database once:

```bash
# 1. Run db/schema.sql, then db/products.sql (HeidiSQL, or the mysql client with --default-character-set=utf8mb4)
# 2. Create the app user and server/.env — steps in docs/BACKEND.md (copy server/.env.example)
cd server
npm install
npm run photos -- "<folder with the owner's photos>"   # crops 17 posters into uploads/products/
# 3. Copy the hand-edited Eros photo (bailando-eros-400.webp, bailando-eros-800.webp) into uploads/products/;
#    import-photos skips it on purpose because its poster shows another brand's logo
npm run export                                        # MySQL → src/data/catalog.json + public/uploads/
```

`npm run export` stops with a list of any missing photo instead of producing a broken site.

## Scripts

| Where | Command | What it does |
|---|---|---|
| root | `npm run dev` | Vite dev server (`dev:lan` to open it from a phone on the same Wi-Fi) |
| root | `npm run build` | type-check (strict) and build to `dist/` |
| root | `npm test` | Vitest + React Testing Library |
| root | `npm run lint` | oxlint |
| root | `npm run demo` | build and serve `dist/` like a host would, reachable on the local network |
| `server/` | `npm run dev` | API on http://localhost:4000 with reload |
| `server/` | `npm test` | API integration tests (needs MySQL) |
| `server/` | `npm run export` | copy the catalog and its photos into the site |
| `server/` | `npm run photos -- "<dir>"` | crop the owner's posters to 4:5 WebP (400 + 800 px) |

## Testing

- **Frontend — 60 tests:** the order message (written test-first: numbering, Persian digits, product codes,
  right-to-left marks for Instagram), the bag reducer and its `localStorage` recovery, filters and their URLs,
  every route, the full flow from *add to bag* to *copy and open DM* including a failed copy, and a guard test
  that fails if the exported catalog is empty, has duplicate codes, or points to a missing photo — run
  `npm test` before every upload.
- **API — 20 integration tests** against a real database: filters, validation (400 for a bad category or
  injected SQL), 404s, a query-count check proving the list endpoint has no N+1, and a path-traversal attempt
  on `/uploads`.

## Performance

Measured on the production build:

- Main bundle **about 127 KB gzipped**; pages other than Home load on demand, and the animation engine (19 KB gzipped)
  loads after the first paint.
- Product photos are 4:5 WebP at 400 and 800 px with `srcset`, so phones download the small file;
  every image box has a fixed ratio, so nothing shifts while loading.
- The hero film went from a 3 MB MP4 with sound to a **280 KB** silent WebM loop (MP4 fallback 519 KB).

## Project structure

```
src/
  pages/          one file per route
  components/     small typed components (home/ holds the Home page sections)
  lib/            data access, bag logic, order message, formatting
  data/           catalog.json — exported from MySQL
  types/          API shapes, mirrored from server/src/types.ts
server/
  src/            Express app, routes, SQL, export script
  scripts/        photo import and demo-image generators
db/               schema.sql, products.sql (the shop's 18 products), seed.sql
docs/             design references, API contract, deployment, content checklist
```

## Deployment

Upload the contents of `dist/` to any static host with two settings enabled: serve `index.html` for unknown
paths, and HTTPS. Customers are in Iran, so test the live link on mobile data without a VPN.
Step by step: [`docs/DEPLOY.md`](docs/DEPLOY.md).

## Roadmap

- Admin panel for the owner (login with hashed passwords and sessions, product form, photo upload)
- Perfume finder: five questions that suggest three perfumes from the shop's own stock
- Real photos of the shop and of every product on the same cream background

## Credits

Design and development by [Mahsa](https://github.com/forurmah). Product names, brands and the images used to
illustrate the five moods belong to their respective owners.
