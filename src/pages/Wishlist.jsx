import { Link } from 'react-router-dom'

import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import ProductGrid from '../components/ProductGrid'
import { ROUTES } from '../constants/routes'
import { useProducts } from '../hooks/useProducts'
import { useWishlist } from '../hooks/useWishlist'

export default function Wishlist() {
  const { products, loading, error, refetch } = useProducts()
  const { wishlistIds } = useWishlist()

  let saved = []
  if (products.length > 0 && wishlistIds.length > 0) {
    saved = products.filter((p) => wishlistIds.includes(p.id))
  }

  return (
    <div className="page page-wishlist">
      <h1>Wishlist</h1>
      <p className="page-wishlist__intro">
        Products you saved for later. Open any item for full details.
      </p>

      {loading ? (
        <LoadingState label="Loading wishlist…" />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : !wishlistIds.length ? (
        <EmptyState
          title="Your wishlist is empty"
          description="Save items from product cards or the details page."
        >
          <Link to={ROUTES.PRODUCTS} className="btn btn--primary">
            Browse products
          </Link>
        </EmptyState>
      ) : !saved.length ? (
        <EmptyState
          title="Could not resolve wishlist items"
          description="Try refreshing — the catalog may still be loading."
        >
          <button type="button" className="btn btn--primary" onClick={refetch}>
            Refresh
          </button>
        </EmptyState>
      ) : (
        <ProductGrid products={saved} />
      )}
    </div>
  )
}
