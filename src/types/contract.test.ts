import { describe, expectTypeOf, it } from 'vitest'
import type * as Server from '../../server/src/types'
import { CATEGORIES, MOODS } from './product'
import type { Category, Mood, ProductDetail, ProductListItem, Variant } from './product'

// CLAUDE.md: the frontend API types must match server/src/types.ts exactly.
// These are checked by TypeScript during `npm run build`, so drift breaks the build, not the site.
describe('API contract', () => {
  it('frontend types equal the server types', () => {
    expectTypeOf<Category>().toEqualTypeOf<Server.Category>()
    expectTypeOf<Mood>().toEqualTypeOf<Server.Mood>()
    expectTypeOf<Variant>().toEqualTypeOf<Server.Variant>()
    expectTypeOf<ProductListItem>().toEqualTypeOf<Server.ProductListItem>()
    expectTypeOf<ProductDetail>().toEqualTypeOf<Server.ProductDetail>()
  })

  it('lists the same categories and moods', () => {
    expectTypeOf(CATEGORIES).toEqualTypeOf<typeof Server.CATEGORIES>()
    expectTypeOf(MOODS).toEqualTypeOf<typeof Server.MOODS>()
  })
})
