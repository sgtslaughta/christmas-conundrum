import { useCallback, useState } from 'react'

/** Parse a raw stored string; corrupt JSON or failed validation yields the fallback. */
export function loadJSON<T>(raw: string | null, fallback: T, validate?: (x: unknown) => boolean): T {
  if (raw === null) return fallback
  try {
    const v: unknown = JSON.parse(raw)
    return !validate || validate(v) ? (v as T) : fallback
  } catch {
    return fallback
  }
}

function read<T>(key: string, initial: T, validate?: (x: unknown) => boolean): T {
  try {
    return loadJSON(localStorage.getItem(key), initial, validate)
  } catch {
    return initial
  }
}

export function useLocalStorage<T>(key: string, initial: T, validate?: (x: unknown) => boolean) {
  const [value, setValue] = useState<T>(() => read(key, initial, validate))
  const set = useCallback(
    (v: T) => {
      setValue(v)
      try {
        localStorage.setItem(key, JSON.stringify(v))
      } catch {
        /* storage full or blocked: keep in-memory value */
      }
    },
    [key],
  )
  const clear = useCallback(() => {
    setValue(initial)
    try {
      localStorage.removeItem(key)
    } catch {
      /* ignore */
    }
  }, [key, initial])
  return [value, set, clear] as const
}
