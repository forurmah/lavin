import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { beforeEach, describe, expect, it } from 'vitest'
import { routes } from './routes'
import { mockApi } from './test/api-mock'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
}

const notFoundTitle = 'این صفحه مثل عطر، پریده است.'

describe('routes', () => {
  beforeEach(() => {
    mockApi()
  })

  it.each([
    ['/', 'عطر اورجینال'],
    ['/shop/perfume', 'عطر و ادکلن'],
    ['/shop/makeup', 'آرایشی'],
    ['/bag', 'سبد شما'],
    ['/ordering', 'سه قدم'],
    ['/about', 'گالری کوچکی از عطر'],
    ['/contact', 'با فروشگاه حرف بزنید'],
  ])('%s renders its page', async (path, title) => {
    renderAt(path)
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(title)
  })

  it('shows a product loaded from the API', async () => {
    renderAt('/product/chevignon-best-of')
    expect(await screen.findByRole('heading', { level: 1, name: 'Best of Chevignon' })).toBeInTheDocument()
    // the code appears in the subtitle and in the price line
    expect(screen.getAllByText('LV-13', { selector: 'bdi' }).length).toBeGreaterThan(0)
  })

  it('lists products on a category page with a count', async () => {
    renderAt('/shop/perfume')
    expect(await screen.findByText('Best of Chevignon')).toBeInTheDocument()
    expect(screen.getByText('۱ محصول')).toBeInTheDocument()
  })

  it('shows the designed empty state when a category has no products', async () => {
    renderAt('/shop/makeup')
    expect(await screen.findByText('فعلاً چیزی اینجا نیست.')).toBeInTheDocument()
  })

  it.each(['/shop/shoes', '/no-such-page', '/product/no-such-perfume'])('%s renders NotFound', async (path) => {
    renderAt(path)
    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent(notFoundTitle)
  })
})
