# Troubleshooting the deployed site

Runbook for "it works on my computer but not on Vercel". Start with the symptom table, then follow the section it points to.

## How the site is built (read this once)

- The live site is **static files** (`dist/`). It never talks to MySQL or to the Express server.
- Products come from `src/data/catalog.json`. Photos come from `public/uploads/products/`.
- Both are **generated on your computer** by `cd server && npm run export` (reads MySQL, copies photos).
- Vercel only **builds what is in GitHub** (`npm run build`). It cannot run the export: it has no MySQL and no `server/uploads/`.

So: anything that is not committed to GitHub does not exist on Vercel. Most deploy bugs are this one rule.

## Symptom table

| What you see on the live site | Most likely cause | Go to |
|---|---|---|
| Product cards show, but images are beige boxes | Photos not in GitHub | [A](#a-beige-boxes-instead-of-product-photos) |
| No products at all, empty grid | `catalog.json` empty or stale | [B](#b-no-products-at-all) |
| `/bag` or a shared product link gives 404 after refresh | Missing SPA fallback | [C](#c-404-after-refresh-or-on-shared-links) |
| Whole site is a 404 or an API error | Wrong Root Directory or preset (deployed `server/`) | [D](#d-wrong-project-settings-on-vercel) |
| Blank white page | Build error or JS error | [E](#e-blank-page-or-failed-build) |
| Works on Wi-Fi with VPN, slow or dead without | Host blocked or slow in Iran | [F](#f-slow-or-unreachable-in-iran) |
| Old content after a deploy | Browser or CDN cache | [G](#g-old-content-after-deploying) |

---

## A. Beige boxes instead of product photos

**Why:** `public/uploads/` was git-ignored, so the photos never reached GitHub. The beige box is the image placeholder color; it is the site's normal "image not loaded" state.

**Confirm (30 seconds):**
1. Open the browser DevTools → **Network** tab → filter **Img** → reload.
2. Click a failed request. If the URL is `/uploads/products/<name>-800.webp` and the status is **404**, the files are not deployed.
3. Or open `https://<site>.vercel.app/uploads/products/<name>-800.webp` directly. 404 = missing.
4. Check GitHub: does `public/uploads/products/` exist in the repo on `main`? If not, that is the cause.

**Fix (Windows, from the project folder):**
```bash
dir server\uploads\products
```
Photos should be there (`-400.webp` and `-800.webp` for each product). If empty: `cd server`, `npm run photos`, `cd ..`.
```bash
mkdir public\uploads
xcopy server\uploads\products public\uploads\products /E /I
```
(`mkdir` saying "already exists" is harmless. If xcopy asks to overwrite, answer `A`.)

Make sure `.gitignore` does **not** contain `public/uploads/`, then:
```bash
git status --short
git add .gitignore public/uploads
git commit -m "fix: include product photos"
git push origin main
```
Wait for Vercel to show **Ready**, then hard refresh (`Ctrl+Shift+R`).

**Prevent:** after changing products always run `cd server && npm run export`, then commit `src/data/catalog.json` **and** `public/uploads/`.

---

## B. No products at all

1. Open `src/data/catalog.json`. If it is `[]` or very short, the export was never run, or MySQL was empty when it ran.
2. Start MySQL (XAMPP), check the products exist in HeidiSQL, then `cd server && npm run export`.
3. Run `npm test` in the project root. It fails on purpose when the catalog is empty or a photo file is missing. **Do not push while it fails.**
4. Commit and push `src/data/catalog.json`.

---

## C. 404 after refresh or on shared links

**Why:** React Router handles `/bag`, `/product/...` in the browser. A static host must serve `index.html` for unknown paths.

**Fix:** `vercel.json` in the repo root must contain a fallback rewrite:
```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```
Vercel serves real files first (photos, JS, fonts), then falls back to `index.html`. Do not use the multi-service config: the API is not deployed.

---

## D. Wrong project settings on Vercel

Correct values when importing the repo:

| Setting | Value |
|---|---|
| Root Directory | repo root (**not** `server`) |
| Application Preset | **Vite** (**not** Express) |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment Variables | none |

If you imported with `server` / Express by mistake: Project → **Settings → General** → fix Root Directory and Framework Preset → **Deployments** → **Redeploy**. Or delete the project and import again.

**Why not deploy `server/`:** it needs a MySQL database. Your MySQL runs on your own computer, which Vercel cannot reach, so the API would crash on every request. The live site does not need the API anyway.

---

## E. Blank page or failed build

1. Vercel → **Deployments** → click the failed deployment → read **Build Logs**. The first red error is the real one.
2. Reproduce locally, it fails the same way:
```bash
npm install
npm run build
npm test
```
3. Common causes: a TypeScript error (`tsc -b` fails the build), a missing file that is imported, a Node version mismatch (set the Node version in Vercel → Settings → General).
4. If the build is green but the page is blank: open DevTools → **Console** and read the first error. A 404 for `/assets/...js` usually means an old cached `index.html` pointing to deleted files; hard refresh.

---

## F. Slow or unreachable in Iran

Vercel, Netlify and GitHub Pages can be slow or blocked for customers in Iran. Always test **on mobile data, without a VPN**, before telling customers the link. If it is bad, host `dist/` on an Iranian static host (Liara, ArvanCloud). The build output is the same; see `docs/DEPLOY.md`.

---

## G. Old content after deploying

1. Check the deployment really finished: Vercel → Deployments → status **Ready**, and it is the **Production** deployment from the latest commit.
2. Hard refresh (`Ctrl+Shift+R`) or open in a private window.
3. Instagram's in-app browser caches aggressively; test in Chrome first.

---

## Pre-deploy checklist (2 minutes, prevents most of the above)

- [ ] MySQL started, products are correct in HeidiSQL
- [ ] `cd server && npm run export`
- [ ] `npm test` passes in the project root
- [ ] `npm run build` passes
- [ ] `npm run demo` → open `http://localhost:4173` with MySQL **stopped**: products and photos still show
- [ ] `git status` shows `src/data/catalog.json` and `public/uploads/` committed
- [ ] `git push origin main`, wait for **Ready**, hard refresh the live site
- [ ] Test on mobile data without a VPN

## The debugging method (works for any "missing thing on the live site")

1. **Look at the Network tab first.** Failed request URL + status code tells you what is missing and whether it is 404 (not deployed), 403/blocked, or a different host.
2. **Ask: is that file in GitHub on `main`?** If not, it cannot be on Vercel. Git-ignored files are the usual culprit: check `.gitignore`.
3. **Reproduce locally** with `npm run demo`. If it works locally but not live, the difference is always something that is on your machine but not in GitHub.
4. **Read the Vercel build log**, not the live site, when a deploy fails.
5. **Fix at the source** (commit the missing thing), never by editing files on Vercel.
