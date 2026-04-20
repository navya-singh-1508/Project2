import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import { BsHeart, BsHeartFill } from 'react-icons/bs'
import { FiShoppingCart } from 'react-icons/fi'
import { toast } from 'react-toastify'

import ErrorState from '../components/ErrorState'
import LoadingState from '../components/LoadingState'
import RatingStars from '../components/RatingStars'
import { ROUTES } from '../constants/routes'
import { useCart } from '../context/CartContext'
import { useProduct } from '../hooks/useProduct'
import { formatPrice, humanizeCategory } from '../utils/helpers'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const NUMERIC_ID = /^\d+$/

/**
 * Separate mini-component so we can put key={product.id} on it.
 * When the id changes, React remounts this block → quantity resets to 1.
 */
function ProductDetailPurchasePanel({ product }) {
  const [qty, setQty] = useState(1)
  const { addToCart, toggleWishlist, isInWishlist } = useCart()
  const wished = isInWishlist(product.id)

  function handleAddToCart() {
    addToCart(product, qty)
    toast.success('Added to cart')
  }

  function handleWishlist() {
    const willSave = !wished
    toggleWishlist(product.id)
    toast.info(willSave ? 'Saved to wishlist' : 'Removed from wishlist')
  }

  return (
    <>
      <div className="product-detail__qty">
        <label htmlFor="detail-qty" className="product-detail__qty-label">
          Quantity
        </label>
        <div className="qty-stepper qty-stepper--lg" role="group">
          <button
            type="button"
            className="qty-stepper__btn"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span id="detail-qty" className="qty-stepper__value">
            {qty}
          </span>
          <button
            type="button"
            className="qty-stepper__btn"
            onClick={() => setQty((q) => q + 1)}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>

      <div className="product-detail__actions">
        <button
          type="button"
          className="btn btn--primary btn--lg product-detail__add"
          onClick={handleAddToCart}
        >
          <FiShoppingCart aria-hidden />
          Add to cart
        </button>
        <button
          type="button"
          className={`btn btn--ghost btn--lg product-detail__wish${wished ? ' product-detail__wish--active' : ''}`}
          onClick={handleWishlist}
          aria-pressed={wished}
        >
          {wished ? <BsHeartFill aria-hidden /> : <BsHeart aria-hidden />}
          {wished ? 'In wishlist' : 'Add to wishlist'}
        </button>
      </div>
    </>
  )
}

export default function ProductDetails() {
  const { id } = useParams()
  const { product, loading, error, refetch } = useProduct(id)

  if (!id || !NUMERIC_ID.test(id)) {
    return <Navigate to={ROUTES.PRODUCTS} replace />
  }

  if (loading) {
    return (
      <div className="page page-product-details">
        <LoadingState label="Loading product…" />
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="page page-product-details">
        <ErrorState
          message={error || 'Product not found'}
          onRetry={refetch}
        />
        <p className="page-product-details__back-wrap">
          <Link to={ROUTES.PRODUCTS} className="link-back">
            ← Back to products
          </Link>
        </p>
      </div>
    )
  }

  const galleryImages = product.image ? [product.image] : []

  return (
    <div className="page page-product-details">
      <p className="page-product-details__back-wrap">
        <Link to={ROUTES.PRODUCTS} className="link-back">
          ← Back to products
        </Link>
      </p>

      <div className="product-detail">
        <div className="product-detail__gallery">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation={galleryImages.length > 1}
            pagination={{ clickable: true }}
            className="product-detail__swiper"
            spaceBetween={12}
          >
            {galleryImages.map((src, i) => (
              <SwiperSlide key={`${src}-${i}`}>
                <div className="product-detail__slide">
                  <img src={src} alt="" decoding="async" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="product-detail__info">
          <span className="product-detail__category">
            {humanizeCategory(product.category)}
          </span>
          <h1 className="product-detail__title">{product.title}</h1>
          <div className="product-detail__rating-row">
            <RatingStars
              rate={product.rating?.rate}
              count={product.rating?.count}
              size={22}
            />
            <span className="product-detail__rating-count">
              ({product.rating?.count ?? 0} reviews)
            </span>
          </div>
          <p className="product-detail__price">{formatPrice(product.price)}</p>
          <p className="product-detail__desc">{product.description}</p>

          <ProductDetailPurchasePanel key={product.id} product={product} />
        </div>
      </div>
    </div>
  )
}
