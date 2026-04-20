import { Navigate, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { toast } from 'react-toastify'
import { v4 as uuidv4 } from 'uuid'
import * as yup from 'yup'

import CartItem from '../components/CartItem'
import { TAX_RATE } from '../constants/checkout'
import { ROUTES } from '../constants/routes'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/helpers'

const schema = yup.object({
  fullName: yup
    .string()
    .required('Full name is required')
    .min(2, 'Please enter your full name'),
  email: yup
    .string()
    .email('Enter a valid email')
    .required('Email is required'),
  address: yup
    .string()
    .required('Shipping address is required')
    .min(4, 'Address looks too short'),
  city: yup
    .string()
    .required('City is required')
    .min(2, 'Enter a valid city'),
})

export default function Checkout() {
  const navigate = useNavigate()
  const { cartItems, cartSummary, clearCart } = useCart()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      address: '',
      city: '',
    },
  })

  // Tax + total: simple math from the cart subtotal (same numbers as before).
  const tax = Math.round(cartSummary.subtotal * TAX_RATE * 100) / 100
  const total = Math.round((cartSummary.subtotal + tax) * 100) / 100

  if (!cartItems.length) {
    return <Navigate to={ROUTES.CART} replace />
  }

  async function onSubmit() {
    await new Promise((r) => setTimeout(r, 400))
    const orderId = uuidv4().slice(0, 8).toUpperCase()
    toast.success(`Order ${orderId} confirmed!`)
    clearCart()
    navigate(ROUTES.HOME, { replace: true })
  }

  return (
    <div className="page page-checkout">
      <h1>Checkout</h1>
      <p className="page-checkout__intro">
        Review your order, enter shipping details, and place your order.
      </p>

      <div className="checkout-layout">
        <section className="checkout-form-section" aria-labelledby="ship-label">
          <h2 id="ship-label" className="checkout-form-section__title">
            Shipping details
          </h2>
          <form className="checkout-form" onSubmit={handleSubmit(onSubmit)}>
            <div className="field">
              <label htmlFor="fullName" className="field__label">
                Full name
              </label>
              <input
                id="fullName"
                className={`field__input${errors.fullName ? ' field__input--error' : ''}`}
                autoComplete="name"
                {...register('fullName')}
              />
              {errors.fullName ? (
                <p className="field__error" role="alert">
                  {errors.fullName.message}
                </p>
              ) : null}
            </div>
            <div className="field">
              <label htmlFor="email" className="field__label">
                Email
              </label>
              <input
                id="email"
                type="email"
                className={`field__input${errors.email ? ' field__input--error' : ''}`}
                autoComplete="email"
                {...register('email')}
              />
              {errors.email ? (
                <p className="field__error" role="alert">
                  {errors.email.message}
                </p>
              ) : null}
            </div>
            <div className="field">
              <label htmlFor="address" className="field__label">
                Address
              </label>
              <input
                id="address"
                className={`field__input${errors.address ? ' field__input--error' : ''}`}
                autoComplete="street-address"
                {...register('address')}
              />
              {errors.address ? (
                <p className="field__error" role="alert">
                  {errors.address.message}
                </p>
              ) : null}
            </div>
            <div className="field">
              <label htmlFor="city" className="field__label">
                City
              </label>
              <input
                id="city"
                className={`field__input${errors.city ? ' field__input--error' : ''}`}
                autoComplete="address-level2"
                {...register('city')}
              />
              {errors.city ? (
                <p className="field__error" role="alert">
                  {errors.city.message}
                </p>
              ) : null}
            </div>
            <button
              type="submit"
              className="btn btn--primary btn--lg btn--block"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Placing order…' : 'Place order'}
            </button>
          </form>
        </section>

        <aside className="checkout-order" aria-label="Order summary">
          <h2 className="checkout-order__title">Order summary</h2>
          <ul className="checkout-order__items">
            {cartItems.map((item) => (
              <li key={item.productId}>
                <CartItem item={item} />
              </li>
            ))}
          </ul>
          <div className="checkout-order__totals">
            <div className="checkout-order__line">
              <span>Subtotal</span>
              <span>{formatPrice(cartSummary.subtotal)}</span>
            </div>
            <div className="checkout-order__line">
              <span>Tax ({Math.round(TAX_RATE * 100)}%)</span>
              <span>{formatPrice(tax)}</span>
            </div>
            <div className="checkout-order__line checkout-order__line--total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
