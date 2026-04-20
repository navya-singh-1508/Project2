import { Link } from 'react-router-dom'

import CartItem from '../components/CartItem'
import EmptyState from '../components/EmptyState'
import { ROUTES } from '../constants/routes'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/helpers'

export default function Cart() {
  const { cartItems, cartSummary } = useCart()
  const hasItems = cartItems.length > 0

  return (
    <div className="page page-cart">
      <h1>Shopping cart</h1>
      <p className="page-cart__intro">
        Update quantities or remove lines. Subtotal updates instantly.
      </p>

      {!hasItems ? (
        <EmptyState
          title="Your cart is empty"
          description="Add products from the catalog or product pages."
        >
          <Link to={ROUTES.PRODUCTS} className="btn btn--primary">
            Shop now
          </Link>
        </EmptyState>
      ) : (
        <div className="cart-layout">
          <ul className="cart-list">
            {cartItems.map((item) => (
              <li key={item.productId}>
                <CartItem item={item} />
              </li>
            ))}
          </ul>
          <aside className="cart-summary" aria-label="Cart totals">
            <h2 className="cart-summary__title">Summary</h2>
            <div className="cart-summary__row">
              <span>Items</span>
              <span>{cartSummary.itemCount}</span>
            </div>
            <div className="cart-summary__row cart-summary__row--emph">
              <span>Subtotal</span>
              <span>{formatPrice(cartSummary.subtotal)}</span>
            </div>
            <Link
              to={ROUTES.CHECKOUT}
              className="btn btn--primary btn--block cart-summary__checkout"
            >
              Proceed to checkout
            </Link>
            <Link to={ROUTES.PRODUCTS} className="btn btn--ghost btn--block">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  )
}
