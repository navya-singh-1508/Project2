import { useEffect, useState } from 'react'

import { fetchProductById } from '../services/api'

/**
 * Fetches one product by id (used on the details page).
 */
export function useProduct(productId) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    if (productId == null || productId === '') {
      setProduct(null)
      setLoading(false)
      setError(null)
      return
    }

    let cancelled = false

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const data = await fetchProductById(productId)
        if (!cancelled) {
          setProduct(data)
        }
      } catch (e) {
        if (!cancelled) {
          setProduct(null)
          setError(
            e instanceof Error ? e.message : 'Failed to load product',
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [productId, retryCount])

  function refetch() {
    setRetryCount((n) => n + 1)
  }

  return { product, loading, error, refetch }
}
