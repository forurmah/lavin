import { useEffect, useEffectEvent, useState } from 'react'

export type AsyncState<T> = {
  data: T | undefined
  loading: boolean
  error: Error | null
  retry: () => void
}

/** The last finished request: which key and attempt it answered, and its result. */
type Result<T> = { key: string; attempt: number; data: T | undefined; error: Error | null }

/**
 * Runs `load` and tracks {data, loading, error}. It runs again whenever `key` changes
 * (e.g. the filters in the URL) and when `retry()` is called. A request that is no longer needed
 * (the user moved on) is cancelled through the AbortSignal, so an old answer never overwrites a new one.
 *
 * "Loading" is not stored: it is worked out during render. If the last result doesn't belong to the
 * current key and attempt, we are still waiting for it.
 */
export function useAsync<T>(load: (signal: AbortSignal) => Promise<T>, key: string): AsyncState<T> {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<Result<T> | null>(null)

  // Always calls the latest `load` without making the effect re-run when the function identity changes.
  const run = useEffectEvent((signal: AbortSignal) => load(signal))

  useEffect(() => {
    const controller = new AbortController()
    run(controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setResult({ key, attempt, data, error: null })
      },
      (err: unknown) => {
        if (controller.signal.aborted) return
        setResult({ key, attempt, data: undefined, error: err instanceof Error ? err : new Error(String(err)) })
      },
    )
    return () => controller.abort()
  }, [key, attempt])

  const current = result !== null && result.key === key && result.attempt === attempt
  return {
    data: current ? result.data : undefined,
    loading: !current,
    error: current ? result.error : null,
    retry: () => setAttempt((n) => n + 1),
  }
}
