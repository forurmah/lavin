import { describe, expect, it } from 'vitest'
import { responsiveSrcSet } from './images'

describe('responsiveSrcSet', () => {
  it('offers the 400px and 800px versions of a product photo', () => {
    expect(responsiveSrcSet('/uploads/products/chevignon-best-of-800.webp')).toBe(
      '/uploads/products/chevignon-best-of-400.webp 400w, /uploads/products/chevignon-best-of-800.webp 800w',
    )
  })

  it('leaves other images alone (e.g. SVG illustrations)', () => {
    expect(responsiveSrcSet('/uploads/demo/bailando-eros-1.svg')).toBeUndefined()
    expect(responsiveSrcSet(null)).toBeUndefined()
  })
})
