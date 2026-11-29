import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useAsync } from './useAsync'

describe('useAsync', () => {
  it('starts loading, then returns the data', async () => {
    const { result } = renderHook(() => useAsync(async () => 'ok', 'k'))
    expect(result.current.loading).toBe(true)
    await waitFor(() => expect(result.current.data).toBe('ok'))
    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBeNull()
  })

  it('returns the error when loading fails', async () => {
    const { result } = renderHook(() => useAsync(async () => Promise.reject(new Error('down')), 'k'))
    await waitFor(() => expect(result.current.error?.message).toBe('down'))
    expect(result.current.data).toBeUndefined()
  })

  it('loads again on retry', async () => {
    const load = vi.fn().mockRejectedValueOnce(new Error('down')).mockResolvedValueOnce('ok')
    const { result } = renderHook(() => useAsync(load, 'k'))
    await waitFor(() => expect(result.current.error).not.toBeNull())
    act(() => result.current.retry())
    await waitFor(() => expect(result.current.data).toBe('ok'))
    expect(load).toHaveBeenCalledTimes(2)
  })

  it('loads again when the key changes and never shows the old data for the new key', async () => {
    const { result, rerender } = renderHook(({ key }) => useAsync(async () => `data for ${key}`, key), {
      initialProps: { key: 'a' },
    })
    await waitFor(() => expect(result.current.data).toBe('data for a'))
    rerender({ key: 'b' })
    expect(result.current.data).toBeUndefined()
    expect(result.current.loading).toBe(true)
    await waitFor(() => expect(result.current.data).toBe('data for b'))
  })
})
