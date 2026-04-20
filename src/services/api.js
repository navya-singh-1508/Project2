import axios from 'axios'

/**
 * Where to call the API from:
 * - During `npm run dev` / `npm run preview`: use Vite proxy (/fakestore → fakestoreapi.com)
 * - Production build on static hosting: call Fake Store directly
 * - Optional override: create .env with VITE_API_BASE=https://fakestoreapi.com
 */
function getBaseURL() {
  const fromEnv = import.meta.env.VITE_API_BASE
  if (fromEnv && String(fromEnv).trim()) {
    return String(fromEnv).replace(/\/$/, '')
  }
  return 'https://dummyjson.com'
}

const client = axios.create({
  baseURL: getBaseURL(),
  timeout: 20_000,
  headers: { Accept: 'application/json' },
})

function toAppError(err) {
  // Axios "Network Error" = no response (offline, blocked host, CORS, SSL, firewall, etc.)
  if (axios.isAxiosError(err)) {
    if (err.code === 'ERR_NETWORK' || err.message === 'Network Error') {
      return new Error(
        'Network error: the shop API could not be reached. Check your internet. If you use VPN or strict Wi‑Fi, try another network or run the app with npm run dev (uses a local proxy).',
      )
    }
    if (!err.response) {
      return new Error(
        err.message || 'No response from the server. Check your connection.',
      )
    }
    const apiMsg = err.response.data?.message
    if (apiMsg) {
      return new Error(String(apiMsg))
    }
    return new Error(
      `Request failed (${err.response.status}). Please try again.`,
    )
  }
  return new Error(
    err?.message || 'Something went wrong. Please try again.',
  )
}

export async function fetchProducts() {
  try {
    const { data } = await client.get('/products?limit=100')
    const products = Array.isArray(data?.products) ? data.products : []
    // 3. Image Validation: Only include products with a valid image URL.
    return products
      .filter(p => p.thumbnail && typeof p.thumbnail === 'string' && p.thumbnail.startsWith('http'))
      .map(p => ({
        id: p.id,
        title: p.title,
        price: p.price,
        description: p.description,
        category: p.category,
        image: p.thumbnail, // Map dummyjson thumbnail to expected 'image' field
        rating: { rate: p.rating, count: Math.floor(p.stock) } // Map dummyjson rating/stock formats
      }))
  } catch (err) {
    throw toAppError(err)
  }
}

export async function fetchProductById(id) {
  try {
    const { data } = await client.get(`/products/${id}`)
    return {
      id: data.id,
      title: data.title,
      price: data.price,
      description: data.description,
      category: data.category,
      image: data.thumbnail,
      rating: { rate: data.rating, count: Math.floor(data.stock) }
    }
  } catch (err) {
    throw toAppError(err)
  }
}
