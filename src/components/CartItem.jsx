import { Link } from 'react-router-dom'
import { HiOutlineTrash } from 'react-icons/hi'

import { productDetailPath } from '../constants/routes'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/helpers'

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart()

  const lineTotal = item.price * item.quantity

  return (
    <div className="cart-item">
      <Link
        to={productDetailPath(item.productId)}
        className="cart-item__media"
        aria-label={`View ${item.title}`}
      >
        <img src={item.image} alt="" loading="lazy" decoding="async" />
      </Link>
      <div className="cart-item__info">
        <Link
          to={productDetailPath(item.productId)}
          className="cart-item__title-link"
        >
          <span className="cart-item__title">{item.title}</span>
        </Link>
        <p className="cart-item__unit">{formatPrice(item.price)} each</p>
        <div className="cart-item__controls">
          <div className="qty-stepper" role="group" aria-label="Quantity">
            <button
              type="button"
              className="qty-stepper__btn"
              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="qty-stepper__value">{item.quantity}</span>
            <button
              type="button"
              className="qty-stepper__btn"
              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <button
            type="button"
            className="cart-item__remove btn btn--ghost"
            onClick={() => removeFromCart(item.productId)}
            aria-label={`Remove ${item.title} from cart`}
          >
            <HiOutlineTrash size={20} aria-hidden />
            Remove
          </button>
        </div>
      </div>
      <p className="cart-item__line">{formatPrice(lineTotal)}</p>
    </div>
  )
}
