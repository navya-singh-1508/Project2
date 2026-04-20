import { useState } from 'react'

import CategoryTabs from '../components/CategoryTabs'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import Filters from '../components/Filters'
import LoadingState from '../components/LoadingState'
import ProductGrid from '../components/ProductGrid'
import SearchBar from '../components/SearchBar'
import { CATEGORY_TABS } from '../constants/filters'
import { useDebounce } from '../hooks/useDebounce'
import { useProducts } from '../hooks/useProducts'
import {
  filterProductsBySearch,
  productMatchesCategoryTab,
  productMatchesPriceRange,
  sortProducts,
} from '../utils/helpers'

const DEFAULT_SORT = 'newest'

export default function Products() {
  const { products, loading, error, refetch } = useProducts()
  const [searchInput, setSearchInput] = useState('')
  const debouncedSearch = useDebounce(searchInput, 380)
  const [activeTab, setActiveTab] = useState('all')
  const [sortBy, setSortBy] = useState(DEFAULT_SORT)
  const [priceRangeId, setPriceRangeId] = useState('any')

  // Plain steps — easy to explain on paper: search → tab → price → sort.
  let filtered = products
  filtered = filterProductsBySearch(filtered, debouncedSearch)
  filtered = filtered.filter((p) =>
    productMatchesCategoryTab(p, activeTab, CATEGORY_TABS),
  )
  filtered = filtered.filter((p) => productMatchesPriceRange(p, priceRangeId))
  filtered = sortProducts(filtered, sortBy)

  return (
    <div className="page page-products">
      <header className="page-products__header">
        <h1 className="page-products__title">Products</h1>
        <p className="page-products__intro">
          Use search (debounced for performance), category tabs, price ranges,
          and sorting to narrow down the catalog.
        </p>
      </header>

      {error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : (
        <>
          <div className="products-toolbar">
            <SearchBar
              value={searchInput}
              onChange={setSearchInput}
              disabled={loading}
            />
            <Filters
              sortBy={sortBy}
              onSortChange={setSortBy}
              priceRangeId={priceRangeId}
              onPriceRangeChange={setPriceRangeId}
              disabled={loading}
            />
          </div>

          <CategoryTabs
            activeId={activeTab}
            onChange={setActiveTab}
            disabled={loading}
          />

          {loading ? (
            <LoadingState label="Loading products…" />
          ) : filtered.length ? (
            <ProductGrid products={filtered} />
          ) : (
            <EmptyState
              title="No matches"
              description="Try another search, category, or price range."
            >
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => {
                  setSearchInput('')
                  setActiveTab('all')
                  setPriceRangeId('any')
                  setSortBy(DEFAULT_SORT)
                }}
              >
                Reset filters
              </button>
            </EmptyState>
          )}
        </>
      )}
    </div>
  )
}
