import { render, screen, within } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { routes } from '../routes'

function renderAt(path: string) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />)
}

const filters = () => screen.findByRole('navigation', { name: 'فیلتر محصولات' })

describe('category filter bar', () => {
  it('shows each option with its count, and leaves out options with no products', async () => {
    renderAt('/shop/perfume')
    const nav = await filters()
    expect(within(nav).getByRole('link', { name: 'همه، ۱۵ محصول' })).toHaveAttribute('aria-current', 'true')
    expect(within(nav).getByRole('link', { name: 'مردانه، ۱۰ محصول' })).toBeInTheDocument()
    // the catalog has no unisex perfume, so that filter would only lead to an empty page
    expect(within(nav).queryByRole('link', { name: /یونیسکس/ })).not.toBeInTheDocument()
  })

  it('keeps filters in the URL, and choosing the active one again clears it', async () => {
    renderAt('/shop/perfume?sub=men')
    const nav = await filters()
    const men = within(nav).getByRole('link', { name: 'مردانه، ۱۰ محصول' })
    expect(men).toHaveAttribute('aria-current', 'true')
    expect(men).toHaveAttribute('href', '/shop/perfume')
    expect(within(nav).getByRole('link', { name: /تازه و پاک/ })).toHaveAttribute('href', '/shop/perfume?sub=men&mood=fresh')
  })

  it('counts each group within the other group’s choice (faceted)', async () => {
    renderAt('/shop/perfume?mood=warm')
    const nav = await filters()
    // both warm perfumes are men's: one real choice, so the gender row is hidden
    expect(within(nav).queryByRole('link', { name: /مردانه/ })).not.toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'گرم و ادویه‌ای، ۲ محصول' })).toHaveAttribute('aria-current', 'true')
  })

  it('shows no filters when there is nothing to choose between', async () => {
    renderAt('/shop/accessory')
    expect(await screen.findByText('Paradise')).toBeInTheDocument()
    expect(screen.queryByRole('navigation', { name: 'فیلتر محصولات' })).not.toBeInTheDocument()
  })
})
