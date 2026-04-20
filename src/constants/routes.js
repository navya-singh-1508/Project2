// All main URLs in one place so typos are avoided
export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  WISHLIST: '/wishlist',
  CART: '/cart',
  CHECKOUT: '/checkout',
}

export function productDetailPath(productId) {
  return `${ROUTES.PRODUCTS}/${productId}`
}
