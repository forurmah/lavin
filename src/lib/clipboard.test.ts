import { afterEach, describe, expect, it, vi } from 'vitest'
import { copyText } from './clipboard'

function stubClipboard(writeText: (text: string) => Promise<void>) {
  Object.defineProperty(window, 'isSecureContext', { value: true, configurable: true })
  Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
}

afterEach(() => {
  Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true })
})

describe('copyText', () => {
  // The iPhone bug: the select-and-copy fallback ran only after `await writeText()` was rejected,
  // when iOS no longer counts the tap, so it always failed in Instagram's in-app browser.
  it('tries select-and-copy synchronously, before anything is awaited', () => {
    const execCommand = vi.fn(() => true)
    document.execCommand = execCommand
    stubClipboard(() => new Promise<void>(() => {})) // never settles

    void copyText('سلام')

    expect(execCommand).toHaveBeenCalledWith('copy')
  })

  it('does not need the Clipboard API when select-and-copy worked', async () => {
    document.execCommand = vi.fn(() => true)
    const writeText = vi.fn(async () => {})
    stubClipboard(writeText)

    await expect(copyText('سلام')).resolves.toBe(true)
    expect(writeText).not.toHaveBeenCalled()
  })

  it('falls back to the Clipboard API when select-and-copy is refused', async () => {
    document.execCommand = vi.fn(() => false)
    const writeText = vi.fn(async () => {})
    stubClipboard(writeText)

    await expect(copyText('سلام')).resolves.toBe(true)
    expect(writeText).toHaveBeenCalledWith('سلام')
  })

  it('reports failure when both are refused', async () => {
    document.execCommand = vi.fn(() => false)
    stubClipboard(async () => {
      throw new DOMException('denied', 'NotAllowedError')
    })

    await expect(copyText('سلام')).resolves.toBe(false)
  })

  it('leaves no hidden textarea behind', async () => {
    document.execCommand = vi.fn(() => true)
    await copyText('سلام')
    expect(document.querySelector('textarea')).toBeNull()
  })
})
