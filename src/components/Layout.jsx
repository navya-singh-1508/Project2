import { NavLink, Outlet } from 'react-router-dom'

import { ROUTES } from '../constants/routes'
import { useCart } from '../context/CartContext'

// One source of truth for the top navigation labels and paths.
const NAV_ITEMS = [
  { to: ROUTES.HOME, label: 'Home', end: true },
  { to: ROUTES.PRODUCTS, label: 'Products', end: false },
  { to: ROUTES.WISHLIST, label: 'Wishlist', end: false },
  { to: ROUTES.CART, label: 'Cart', end: false },
  { to: ROUTES.CHECKOUT, label: 'Checkout', end: false },
]

function navClass({ isActive }) {
  return `nav-link${isActive ? ' nav-link--active' : ''}`
}

export default function Layout() {
  const { cartSummary } = useCart()
  const count = cartSummary.itemCount

  return (
    <div className="app-layout">
      <header className="app-header">
        <NavLink to={ROUTES.HOME} className="app-logo">
          ShopExplore
        </NavLink>
        <nav className="app-nav" aria-label="Main">
          {NAV_ITEMS.map(({ to, label, end }) => (
            <NavLink key={to} to={to} className={navClass} end={end}>
              {label === 'Cart' && count > 0 ? (
                <span className="nav-link__row">
                  {label}
                  <span className="nav-badge" aria-label={`${count} items in cart`}>
                    {count > 99 ? '99+' : count}
                  </span>
                </span>
              ) : (
                label
              )}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="app-main">
        {/* Child routes render here (from App.jsx). */}
        <Outlet />
      </main>
    </div>
  )
}
