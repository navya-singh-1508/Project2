import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi'

import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import ProductGrid from '../components/ProductGrid'
import { ROUTES } from '../constants/routes'
import { useProducts } from '../hooks/useProducts'

export default function Home() {
  const { products, loading, error, refetch } = useProducts()

  // "Featured" = highest rated products, first 8 (same idea as before).
  let featured = []
  if (products.length > 0) {
    featured = [...products]
      .sort((a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0))
      .slice(0, 8)
  }

  return (
    <div className="page page-home">
      <section className="hero">
        {/* framer-motion is required by the project — small fade-in on the hero text */}
        <motion.div
          className="hero__copy"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <p className="hero__eyebrow">ShopExplore</p>
          <h1 className="hero__title">Discover products you will love</h1>
          <p className="hero__sub">
            Search, filter, and sort thousands of items. Build a wishlist and
            checkout with a clear order summary — all in one fast storefront
            experience.
          </p>
          <div className="hero__actions">
            <Link to={ROUTES.PRODUCTS} className="btn btn--primary btn--lg">
              Browse catalog
              <HiArrowRight aria-hidden />
            </Link>
            <Link to={ROUTES.CART} className="btn btn--ghost btn--lg">
              View cart
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2 className="section__title">Featured picks</h2>
          <p className="section__desc">
            Top-rated products from the Fake Store catalog.
          </p>
          <Link to={ROUTES.PRODUCTS} className="section__link">
            See all products
          </Link>
        </div>

        {loading ? (
          <LoadingState label="Loading featured products…" />
        ) : error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : featured.length ? (
          <ProductGrid products={featured} />
        ) : (
          <EmptyState
            title="No products yet"
            description="We could not load featured items. Try again in a moment."
          />
        )}
      </section>
    </div>
  )
}
