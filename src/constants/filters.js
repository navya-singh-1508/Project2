// Price buckets for the dropdown on the Products page
export const PRICE_RANGES = [
  { id: 'any', label: 'Any price', min: 0, max: Number.POSITIVE_INFINITY },
  { id: '0-100', label: '$0 – $100', min: 0, max: 100 },
  { id: '100-500', label: '$100 – $500', min: 100, max: 500 },
  { id: '500-1000', label: '$500 – $1,000', min: 500, max: 1000 },
  { id: '1000+', label: '$1,000+', min: 1000, max: Number.POSITIVE_INFINITY },
]

export const SORT_OPTIONS = [
  { id: 'newest', label: 'Newest' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'rating', label: 'Rating' },
]

// Category tabs mapped strictly to one API category string
export const CATEGORY_TABS = [
  { id: 'all', label: 'All Products', category: 'all' },
  { id: 'beauty', label: 'Beauty', category: 'beauty' },
  { id: 'fragrances', label: 'Fragrances', category: 'fragrances' },
  { id: 'furniture', label: 'Furniture', category: 'furniture' },
  { id: 'groceries', label: 'Groceries', category: 'groceries' },
]
