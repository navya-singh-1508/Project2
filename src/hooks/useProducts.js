import { useEffect, useState } from 'react'

import { fetchProducts } from '../services/api'

/**
 * Fetches every product for the Fake Store demo API.
 * Runs on mount; call refetch() to try again after an error.
 */
export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  // Changing this number re-runs the effect below (simple "retry" trick).
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchProducts()
        if (!cancelled) {
          setProducts(data)
        }
      } catch (e) {
        if (!cancelled) {
          setProducts([])
          setError(
            e instanceof Error ? e.message : 'Failed to load products',
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    load()

    // If the component unmounts while the request is in flight, ignore results.
    return () => {
      cancelled = true
    }
  }, [retryCount])

  function refetch() {
    setRetryCount((n) => n + 1)
  }

  return { products, loading, error, refetch }
}
