import { Router } from 'express'
import { z } from 'zod'
import { HttpError } from '../errors.js'
import { getProductBySlug, listProducts } from '../sql/products.js'
import { CATEGORIES, MOODS } from '../types.js'

// Whitelists: anything outside these shapes is rejected with 400 before it gets near SQL.
const listQuery = z.object({
  category: z.enum(CATEGORIES).optional(),
  sub: z.string().regex(/^[a-z]{1,40}$/, 'lowercase letters only').optional(),
  mood: z.enum(MOODS).optional(),
  featured: z
    .enum(['1', '0', 'true', 'false'])
    .transform((value) => value === '1' || value === 'true')
    .optional(),
  limit: z.coerce.number().int().min(1).max(100).default(60),
})

const slugParam = z
  .string()
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'lowercase letters, digits and dashes only')

export const productsRouter = Router()

// Routes stay thin: validate → call the function that owns the SQL → respond.
// Express 5 passes errors thrown in async handlers to the error handler automatically.

productsRouter.get('/', async (req, res) => {
  const filters = listQuery.parse(req.query)
  res.json(await listProducts(filters))
})

productsRouter.get('/:slug', async (req, res) => {
  const slug = slugParam.parse(req.params.slug)
  const product = await getProductBySlug(slug)
  if (!product) throw new HttpError(404, 'Product not found')
  res.json(product)
})
