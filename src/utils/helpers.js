/**
 * Small pure functions used in several pages (keeps JSX easier to read).
 */
import { PRICE_RANGES } from '../constants/filters'

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export function formatPrice(value) {
  return priceFormatter.format(Number(value) || 0)
}

export function humanizeCategory(slug) {
  if (!slug) return ''
  return String(slug)
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}

export function sortProducts(products, sortBy) {
  const copy = [...products]
  switch (sortBy) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price)
    case 'rating':
      return copy.sort(
        (a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0),
      )
    case 'newest':
      return copy.sort((a, b) => b.id - a.id)
    default:
      return copy
  }
}

export function getPriceRangeById(id) {
  return PRICE_RANGES.find((r) => r.id === id) ?? PRICE_RANGES[0]
}

export function productMatchesPriceRange(product, rangeId) {
  const range = getPriceRangeById(rangeId)
  if (!range || range.id === 'any') return true
  const p = product.price
  if (range.id === '1000+') return p >= range.min
  return p >= range.min && p <= range.max
}

export function productMatchesCategoryTab(product, tabId, tabs) {
  if (tabId === 'all') return true
  const tab = tabs.find((t) => t.id === tabId)
  if (!tab || !tab.category || tab.category === 'all') return true
  
  // Strict Category Filtering: only items with category === selectedCategory
  return product.category === tab.category
}

export function filterProductsBySearch(products, query) {
  const q = query.trim().toLowerCase()
  if (!q) return products
  return products.filter((p) => p.title.toLowerCase().includes(q))
}
