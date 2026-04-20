/**
 * Global cart + wishlist (Context API — required by the project).
 * Any component under <CartProvider> can call useCart().
 */
import { createContext, useContext, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  // Lines in the shopping cart
  const [cartItems, setCartItems] = useState([])
  // Saved product ids for the wishlist page
  const [wishlistIds, setWishlistIds] = useState([])

  // --- Cart totals (recomputed whenever cartItems changes) ---
  let itemCount = 0
  let subtotal = 0
  for (const item of cartItems) {
    itemCount += item.quantity
    subtotal += item.price * item.quantity
  }

  function addToCart(product, quantity = 1) {
    setCartItems((prev) => {
      const alreadyThere = prev.find((row) => row.productId === product.id)
      if (alreadyThere) {
        return prev.map((row) =>
          row.productId === product.id
            ? { ...row, quantity: row.quantity + quantity }
            : row,
        )
      }
      return [
        ...prev,
        {
          productId: product.id,
          quantity,
          price: product.price,
          title: product.title,
          image: product.image,
        },
      ]
    })
  }

  function removeFromCart(productId) {
    setCartItems((prev) => prev.filter((row) => row.productId !== productId))
  }

  function updateQuantity(productId, quantity) {
    if (quantity < 1) {
      setCartItems((prev) => prev.filter((row) => row.productId !== productId))
      return
    }
    setCartItems((prev) =>
      prev.map((row) =>
        row.productId === productId ? { ...row, quantity } : row,
      ),
    )
  }

  function clearCart() {
    setCartItems([])
  }

  function addToWishlist(productId) {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev : [...prev, productId],
    )
  }

  function removeFromWishlist(productId) {
    setWishlistIds((prev) => prev.filter((id) => id !== productId))
  }

  function toggleWishlist(productId) {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    )
  }

  function isInWishlist(productId) {
    return wishlistIds.includes(productId)
  }

  const value = {
    cartItems,
    wishlistIds,
    cartSummary: { itemCount, subtotal },
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
  }

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  )
}

// Hook must sit next to the Provider in this beginner setup.
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used inside <CartProvider>')
  }
  return ctx
}
