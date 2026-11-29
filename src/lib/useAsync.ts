import { useEffect, useEffectEvent, useState } from 'react'

export type AsyncState<T> = {
  data: T | undefined
  loading: boolean
  error: Error | null
  retry: () => void
}

type Snapshot<T> = { key: string; data: T | undefined; error: Error | null; loading: boolean }

/**
 * Runs `load` and tracks {data, loading, error}. It runs again whenever `key` changes
 * (e.g. the filters in the URL) and when `retry()` is called. A request that is no longer needed
 * (the user moved on) is cancelled through the AbortSignal, so an old answer never overwrites a new one.
 */
export function useAsync<T>(load: (signal: AbortSignal) => Promise<T>, key: string): AsyncState<T> {
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState<Snapshot<T>>({ key, data: undefined, error: null, loading: true })

  // Always calls the latest `load` without making the effect re-run when the function identity changes.
  const run = useEffectEvent((signal: AbortSignal) => load(signal))

  useEffect(() => {
    const controller = new AbortController()
    setState((prev) => ({ key, data: prev.key === key ? prev.data : undefined, error: null, loading: true }))

    run(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setState({ key, data, error: null, loading: false })
      },
      (err: unknown) => {
        if (controller.signal.aborted) return
        setState({ key, data: undefined, error: err instanceof Error ? err : new Error(String(err)), loading: false })
      },
    )

    return () => controller.abort()
  }, [key, attempt])

  // Until the effect has started for a new key, report "loading" rather than the previous key's data.
  const current = state.key === key
  return {
    data: current ? state.data : undefined,
    loading: current ? state.loading : true,
    error: current ? state.error : null,
    retry: () => setAttempt((n) => n + 1),
  }
}
