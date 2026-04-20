import { Link } from 'react-router-dom'
import { BsHeart, BsHeartFill } from 'react-icons/bs'
import { FiShoppingCart } from 'react-icons/fi'
import { toast } from 'react-toastify'

import { productDetailPath } from '../constants/routes'
import { useCart } from '../context/CartContext'
import { formatPrice, humanizeCategory } from '../utils/helpers'

import RatingStars from './RatingStars'

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart()
  const wished = isInWishlist(product.id)

  function handleAddToCart(event) {
    event.preventDefault()
    event.stopPropagation()
    addToCart(product, 1)
    const short =
      product.title.length > 42
        ? `${product.title.slice(0, 42)}…`
        : product.title
    toast.success(`${short} added to cart`)
  }

  function handleWishlist(event) {
    event.preventDefault()
    event.stopPropagation()
    const willSave = !wished
    toggleWishlist(product.id)
    toast.info(willSave ? 'Saved to wishlist' : 'Removed from wishlist')
  }

  return (
    <article className="product-card">
      <Link
        to={productDetailPath(product.id)}
        className="product-card__link"
        aria-label={`View ${product.title}`}
      >
        <div className="product-card__media">
          <img
            src={product.image}
            alt=""
            className="product-card__img"
            loading="lazy"
            decoding="async"
          />
          <button
            type="button"
            className={`product-card__wish${wished ? ' product-card__wish--active' : ''}`}
            onClick={handleWishlist}
            aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            {wished ? <BsHeartFill size={18} /> : <BsHeart size={18} />}
          </button>
        </div>
        <div className="product-card__body">
          <span className="product-card__category">
            {humanizeCategory(product.category)}
          </span>
          <h2 className="product-card__title">{product.title}</h2>
          <div className="product-card__rating">
            <RatingStars
              rate={product.rating?.rate}
              count={product.rating?.count}
            />
          </div>
          <div className="product-card__footer">
            <span className="product-card__price">
              {formatPrice(product.price)}
            </span>
          </div>
        </div>
      </Link>
      <div className="product-card__actions">
        <button
          type="button"
          className="btn btn--primary product-card__cart-btn"
          onClick={handleAddToCart}
        >
          <FiShoppingCart aria-hidden />
          Add to cart
        </button>
      </div>
    </article>
  )
}
