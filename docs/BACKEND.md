# Lavin backend — Node + Express + TypeScript + MySQL

## Why a backend exists at all

A React app runs **inside the customer's browser**. It cannot open a MySQL connection, because the
database password would have to be shipped to every visitor. So the browser talks to our own small
API over HTTP, and only that API talks to MySQL:

```
browser (React)  ──HTTP──>  Express API  ──mysql2──>  MySQL (lavin)
                                  └── serves /uploads/*.jpg (product photos)
```

The database password lives only in `server/.env`, which is never committed.

## Folder layout

```
lavin/
├── src/                  frontend (already built on Day 1)
├── db/
│   ├── schema.sql        tables — run in HeidiSQL
│   └── seed.sql          3 test products
├── server/
│   ├── src/
│   │   ├── index.ts      Express app, CORS, static /uploads, error handler
│   │   ├── db.ts         mysql2/promise connection pool
│   │   ├── routes/products.ts
│   │   ├── types.ts      row types, shared shape with the frontend
│   │   └── sql/          one named query per file or per function (no string building)
│   ├── uploads/          product photos (git-ignored except .gitkeep)
│   ├── .env              DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME, PORT  ← never commit
│   ├── .env.example      the same keys with empty values  ← commit this
│   ├── package.json
│   └── tsconfig.json
└── docs/
```

Two `package.json` files, two `npm install`s, two terminals while developing. That's normal.

## API contract (v1)

All responses are JSON. Prices are integers in toman, or `null` when the shop confirms in the DM.
For now **every** price is `null`: the owner decided prices are only given in the DM (docs/CONTENT.md),
and the site shows «قیمت در دایرکت» instead. The fields stay so prices can be switched on later.
Image URLs come back ready to use: `/uploads/<filename>`.

| Method | Path | Query | Returns |
|---|---|---|---|
| GET | `/api/health` | – | `{ ok: true }` — used to check the server is up |
| GET | `/api/products` | `category`, `sub`, `mood`, `featured`, `limit` | `Product[]` (first image + cheapest price only) |
| GET | `/api/products/:slug` | – | one `Product` with all `variants` and `images`, or 404 |

`GET /api/products` item shape:

```ts
type ProductListItem = {
  id: number
  slug: string
  code: string                  // e.g. "LV-13", what the customer sends in the DM
  brand: string
  name: string
  category: 'perfume' | 'makeup' | 'accessory'
  subcategory: string | null
  mood: 'fresh' | 'floral' | 'sweet' | 'warm' | 'woody' | null
  inStock: boolean
  image: { url: string; alt: string | null } | null
  fromPrice: number | null      // cheapest in-stock variant
}
```

`GET /api/products/:slug` adds:

```ts
  description: string | null
  notes: { top: string | null; mid: string | null; base: string | null }
  images: { url: string; alt: string | null }[]
  variants: { id: number; label: string; shadeHex: string | null; price: number | null; inStock: boolean }[]
```

**Rules for the API code**
- Every query uses **placeholders** (`WHERE category = ?`), never string concatenation. That's how SQL
  injection is prevented, and it's a question you will be asked in an interview.
- Validate query params against a whitelist before they reach SQL (`category` must be one of the three).
- Convert MySQL's `TINYINT(1)` to real booleans in one place, not in each route.
- Errors: 400 for bad input, 404 for a missing slug, 500 otherwise. Never leak SQL text to the browser.
- `/api/products` must return in one or two queries, not one query per product (the N+1 problem).

## Local development

**Update (static catalog):** the site no longer calls the API while running. The catalog is exported from
MySQL into the site, so the live site is plain files and keeps working with no server. Why: a database and
API on a laptop stop whenever the laptop sleeps, and customers' phones can't reach a laptop anyway.

Working on the site needs only Vite:

```
npm run dev                  # in the project root → http://localhost:5173
```

After changing products in HeidiSQL, refresh the built-in copy (MySQL must be running for this step only):

```
cd server && npm run export  # writes src/data/catalog.json and public/uploads/
```

The API (`cd server && npm run dev`, port 4000) and its tests stay: `export` uses the same SQL functions,
and the v2 admin panel will need it. Publishing steps are in `docs/DEPLOY.md`.

## Setting up MySQL in HeidiSQL (one time)

1. Open HeidiSQL → **New** session → Network type: *MariaDB or MySQL (TCP/IP)*,
   Hostname `127.0.0.1`, User `root`, your root password, Port `3306` → **Open**.
2. **File → Run SQL file…** → pick `db/schema.sql` → run it. The `lavin` database and 3 tables appear.
3. Run `db/seed.sql` the same way. You should see 3 rows in `products`.
4. Create a user for the app instead of using `root` (good habit, and a one-line interview answer):

   ```sql
   CREATE USER 'lavin_app'@'localhost' IDENTIFIED BY 'a-long-random-password';
   GRANT SELECT, INSERT, UPDATE, DELETE ON lavin.* TO 'lavin_app'@'localhost';
   FLUSH PRIVILEGES;
   ```

5. Put those details in `server/.env`:

   ```
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_USER=lavin_app
   DB_PASSWORD=a-long-random-password
   DB_NAME=lavin
   PORT=4000
   ```

6. Check `server/.env` is listed in `.gitignore` **before** your next push.

## Product photos

- The owner's photos go in `server/uploads/`, named after the product slug:
  `test-perfume-1-1.jpg`, `test-perfume-1-2.jpg`, …
- Express serves that folder read-only at `/uploads`.
- Insert the file name into `product_images` (HeidiSQL, or ask Claude Code to write the INSERT).
- Resize before adding: max 1600px on the long side, WebP or JPEG under ~300 KB. Mobile internet in
  Iran is slow, and this is the single biggest thing you control for speed.
- Upload-from-a-form comes with the admin panel, after launch.

## Going live (read this before Day 11)

**A database on your laptop is not reachable from the internet.** So for the real launch you need a host
that gives you both a Node process and a MySQL database. Static hosts like Vercel or Netlify alone are
not enough any more.

Workable shapes, in the order I'd try them:

1. **One Iranian host for everything** (Liara, Arvan, or similar): a Node app + a managed MySQL + a disk
   for `uploads`. No VPN needed for your customers, and that's the point.
2. **Shared cPanel hosting**: it almost always has MySQL, but often no Node. If that's all you have,
   the API has to be rewritten in PHP, so check for Node support *before* you buy.
3. **A small VPS**: full control, but you also become the person who patches the server.

Whichever you pick, the launch steps are the same: create the database, run `schema.sql` there, set the
env vars on the host, upload the photos, point the frontend at the API's address, and test **without a VPN**.

## What you gave up, and what you gained

- **Gave up:** auth, storage and an auto-generated API that Supabase handed you for free. The admin panel
  will now take longer, because login has to be written by hand (sessions or JWT, hashed passwords).
- **Gained:** you own the whole stack. "I designed a MySQL schema, wrote a typed Express API over it, and
  prevented SQL injection with parameterised queries" is a much stronger interview story than
  "I used Supabase". It also keeps every piece of the shop's data in Iran.
