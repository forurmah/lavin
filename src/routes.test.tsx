import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { routes } from './routes'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
}

describe('routes', () => {
  it.each([
    ['/', 'لاوین گالری'],
    ['/shop/perfume', 'عطر'],
    ['/product/some-slug', 'محصول'],
    ['/bag', 'سبد خرید'],
    ['/ordering', 'نحوهٔ سفارش'],
    ['/about', 'دربارهٔ ما'],
    ['/contact', 'تماس با ما'],
  ])('%s renders its page', (path, title) => {
    renderAt(path)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(title)
  })

  it.each(['/shop/shoes', '/no-such-page'])('%s renders NotFound', (path) => {
    renderAt(path)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('این صفحه پیدا نشد')
  })
})
