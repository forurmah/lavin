# Publishing Lavin

The live site is **plain static files** (the `dist/` folder). Products and photos are built in, so there is
no database or server that can stop. Any static host works.

## Every time products change

1. Start MySQL (XAMPP Control Panel → Start) and edit products in HeidiSQL.
2. `cd server && npm run export` — copies the catalog and photos into the site.
3. `npm test` in the project root — it fails on purpose if the catalog is empty or a photo is missing.
   Then `npm run build`.
4. Upload the **contents** of `dist/` to the host, replacing the old files.

MySQL can be stopped again afterwards. The live site never talks to it.

## Check it before uploading

`npm run demo` builds the site and serves `dist/` on port 4173, the same way a host will
(also reachable from a phone on the same Wi-Fi). If it works there with MySQL stopped, it will work online.

## What the host must do

- **Serve `index.html` for unknown paths** ("SPA fallback" / "rewrite all to index.html"). Without it,
  refreshing `/bag` or opening a shared product link gives the host's 404 page. Every static host has a
  setting for this; enable it when creating the site.
- **HTTPS.** "Copy message" uses the clipboard, which browsers only allow on HTTPS
  (there is a fallback, but HTTPS is the normal path).

## Choosing a host (customers are in Iran)

Test the live link **on mobile data, without a VPN** before giving it to customers. Hosts outside Iran
(Netlify, Vercel, GitHub Pages) can be slow or blocked there. An Iranian host with static-site hosting
(e.g. Liara or ArvanCloud) avoids that; sign-up and payment have to be done by you.

## Something wrong on the live site?

See `docs/TROUBLESHOOTING.md` (missing photos, empty catalog, 404 on refresh, wrong Vercel settings).
