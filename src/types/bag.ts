/** One line in the bag: a specific variant (size or shade) of a product, with a quantity. */
export type BagItem = {
  variantId: number
  productId: number
  slug: string
  code: string
  brand: string
  name: string
  variantLabel: string
  imageUrl: string | null
  qty: number
}
