/**
 * Custom hook required by the project brief (wishlist).
 * All wishlist data still lives in CartContext — this hook is a short alias.
 */
import { useCart } from '../context/CartContext'

export function useWishlist() {
  const {
    wishlistIds,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
  } = useCart()

  return {
    wishlistIds,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
  }
}
