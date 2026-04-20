import { useEffect, useState } from 'react'

/**
 * Returns a value that only updates after `delayMs` milliseconds of no changes.
 * Used so the product list does not filter on every keystroke while typing.
 */
export function useDebounce(value, delayMs = 400) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs)
    return () => clearTimeout(timer)
  }, [value, delayMs])

  return debounced
}
