// Exports the catalog from MySQL into the frontend, so the live site needs no database or API.
//
//   cd server && npm run export
//
// Writes:
//   src/data/catalog.json   every product with variants and images, same shape as GET /api/products/:slug,
//                           plus `featured` (the API filters by it in SQL instead of returning it)
//   public/uploads/...      the photos those products use (copied from server/uploads)
//
// It uses the same SQL functions as the API, so the shapes can't drift.
// Run it after changing products in HeidiSQL, then `npm run build` in the project root.

import { copyFileSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { pool } from './db.js'
import { getProductBySlug, listProducts } from './sql/products.js'
import type { ProductDetail } from './types.js'

const serverDir = fileURLToPath(new URL('..', import.meta.url))
const rootDir = join(serverDir, '..')
const uploadsDir = join(serverDir, 'uploads')
const publicUploads = join(rootDir, 'public', 'uploads')
const catalogFile = join(rootDir, 'src', 'data', 'catalog.json')

/** "/uploads/demo/a%20b.svg" → "demo/a b.svg" */
function uploadPath(url: string): string {
  return decodeURIComponent(url.replace(/^\/uploads\//, ''))
}

async function main() {
  const list = await listProducts({ limit: 100 })
  const featured = new Set((await listProducts({ featured: true, limit: 100 })).map((p) => p.slug))
  const products: (ProductDetail & { featured: boolean })[] = []
  for (const item of list) {
    const product = await getProductBySlug(item.slug)
    if (product) products.push({ ...product, featured: featured.has(product.slug) })
  }
  if (products.length === 0) throw new Error('The database has no products. Run db/products.sql first.')

  // Copy exactly the images the catalog uses; a missing file stops the export instead of shipping a broken site.
  const files = new Set(products.flatMap((p) => p.images.map((img) => uploadPath(img.url))))
  for (const file of [...files]) {
    if (file.endsWith('-800.webp')) files.add(file.replace(/-800\.webp$/, '-400.webp'))
  }
  const missing = [...files].filter((file) => !existsSync(join(uploadsDir, file)))
  if (missing.length > 0) {
    throw new Error(
      `Missing photos in server/uploads:\n  ${missing.join('\n  ')}\n` +
        'Run `npm run photos -- "<photos folder>"` first (see server/README.md).',
    )
  }

  rmSync(publicUploads, { recursive: true, force: true })
  for (const file of files) {
    const target = join(publicUploads, file)
    mkdirSync(dirname(target), { recursive: true })
    copyFileSync(join(uploadsDir, file), target)
  }

  mkdirSync(dirname(catalogFile), { recursive: true })
  writeFileSync(catalogFile, JSON.stringify(products, null, 2) + '\n')
  console.log(`Exported ${products.length} products and ${files.size} images.`)
  console.log('Next: `npm run build` in the project root, then upload the dist/ folder.')
}

main()
  .catch((err: unknown) => {
    console.error(err instanceof Error ? err.message : err)
    process.exitCode = 1
  })
  .finally(() => void pool.end())
