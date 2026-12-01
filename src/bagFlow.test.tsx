import { fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { routes } from './routes'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
}

async function addBestOfToBag() {
  renderAt('/product/chevignon-best-of')
  fireEvent.click(await screen.findByRole('button', { name: 'افزودن به سبد' }))
  fireEvent.click(await screen.findByRole('link', { name: 'دیدن سبد و ارسال ←' }))
}

describe('the order flow', () => {
  it('adds a product, updates the header count and builds the DM message with the code', async () => {
    await addBestOfToBag()
    expect(await screen.findByRole('heading', { level: 1, name: 'سبد شما' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'سبد خرید، ۱ کالا' })).toBeInTheDocument()
    expect(screen.getByLabelText('متن پیام')).toHaveTextContent('کد LV-13')
  })

  it('keeps the bag after a reload (localStorage)', async () => {
    await addBestOfToBag()
    await screen.findByRole('heading', { level: 1, name: 'سبد شما' })
    // a fresh app instance reading the same storage
    document.body.innerHTML = ''
    renderAt('/bag')
    expect(await screen.findByText('Best of Chevignon')).toBeInTheDocument()
  })

  it('copies the message and opens the Instagram DM', async () => {
    const writeText = vi.fn(async (_text: string) => {})
    Object.defineProperty(window, 'isSecureContext', { value: true, configurable: true })
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    const open = vi.spyOn(window, 'open').mockReturnValue(null)
    const assign = vi.fn()
    vi.stubGlobal('location', { ...window.location, assign })

    await addBestOfToBag()
    fireEvent.click(await screen.findByRole('button', { name: 'کپی پیام و ارسال در دایرکت' }))

    expect(await screen.findByText('متن کپی شد — در دایرکت جای‌گذاری کنید و بفرستید.')).toBeInTheDocument()
    expect(writeText.mock.calls[0]?.[0]).toContain('کد LV-13')
    expect(open).toHaveBeenCalledWith('https://ig.me/m/lavin_gallery__', '_blank')
  })

  it('shows the text to copy by hand when copying fails, and does not open the DM', async () => {
    Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true })
    document.execCommand = vi.fn(() => false)
    const open = vi.spyOn(window, 'open')

    await addBestOfToBag()
    fireEvent.click(await screen.findByRole('button', { name: 'کپی پیام و ارسال در دایرکت' }))

    expect(await screen.findByText(/کپی خودکار انجام نشد/)).toBeInTheDocument()
    expect((screen.getByLabelText('متن پیام برای کپی') as HTMLTextAreaElement).value).toContain('کد LV-13')
    expect(screen.getByRole('link', { name: 'باز کردن دایرکت لاوین ←' })).toHaveAttribute('href', 'https://ig.me/m/lavin_gallery__')
    expect(open).not.toHaveBeenCalled()
  })
})
