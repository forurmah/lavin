# Lavin API

Express + TypeScript + `mysql2/promise` over the local MySQL database `lavin`.
The contract and the rules are in [`docs/BACKEND.md`](../docs/BACKEND.md).

## First time

1. MySQL running (XAMPP / HeidiSQL), then run `db/schema.sql` and `db/products.sql`.
2. Create the `lavin_app` user (SQL in `docs/BACKEND.md`) and copy `.env.example` to `.env` with its password.
3. `npm install`

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | API on http://localhost:4000, restarts when you save |
| `npm test` | integration tests against the local database (MySQL must be running) |
| `npm run build` | compile to `dist/` |
| `npm start` | run the compiled API |
| `npm run photos -- "<photos folder>"` | crop the owner's posters to 4:5 WebP (400 + 800 wide) in `uploads/products/` — needs ffmpeg |
| `npm run images` | regenerate the demo bottle illustrations in `uploads/demo/` |
| `npm run export` | copy the catalog (MySQL) and its photos into the site: `src/data/catalog.json`, `public/uploads/` |

Product photos are git-ignored. On a fresh clone, run `npm run photos` once with the owner's photos folder,
otherwise those products show the empty image box.

**The live site doesn't use this API.** `npm run export` copies the catalog and photos into the frontend,
so the published site is static files with no server to keep running (see `docs/DEPLOY.md`).
Run the export after every product change in HeidiSQL.

(Still available: `node dist/index.js --site --lan` serves the API and the built frontend together on port 4000.)

## Files

- `src/index.ts` starts the server · `src/app.ts` builds the Express app (routes, `/uploads`, error handler)
- `src/env.ts` reads and checks `.env` · `src/db.ts` the connection pool
- `src/routes/products.ts` validation (zod) → `src/sql/products.ts` the SQL → `src/mappers.ts` rows to API shapes
- `src/types.ts` API shapes, mirrored by `src/types/product.ts` in the frontend
