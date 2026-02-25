'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCartStore } from '@/lib/cart-store'
import { penceToDisplay } from '@/lib/stripe'
import { SHIPPING_OPTIONS } from '@/lib/types'

export default function CheckoutPage() {
  const { items, removeItem, updateQuantity, total, itemCount } = useCartStore()
  const [selectedShipping, setSelectedShipping] = useState(SHIPPING_OPTIONS[0])
  const [couponCode, setCouponCode] = useState('')
  const [couponError, setCouponError] = useState('')
  const [discount, setDiscount] = useState(0)
  const [loading, setLoading] = useState(false)

  const subtotal = total()
  const grandTotal = subtotal + selectedShipping.price - discount

  const applyCoupon = async () => {
    if (!couponCode.trim()) return
    try {
      const res = await fetch('/api/coupon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode, subtotal }),
      })
      const data = await res.json()
      if (data.error) {
        setCouponError(data.error)
        setDiscount(0)
      } else {
        setCouponError('')
        setDiscount(data.discount)
      }
    } catch {
      setCouponError('Unable to verify coupon. Please try again.')
    }
  }

  const handleCheckout = async () => {
    if (!items.length) return
    setLoading(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          shippingOptionId: selectedShipping.id,
          couponCode: couponCode || null,
        }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert('Checkout error. Please try again.')
      }
    } catch {
      alert('Checkout error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="font-mono text-xs text-primary/40 uppercase tracking-widest mb-3">Cart Empty</div>
        <h1 className="font-sans font-bold text-2xl text-primary mb-4">Your cart is empty</h1>
        <p className="text-primary/60 mb-8 text-sm">Add some research compounds to get started.</p>
        <Link
          href="/products"
          className="bg-primary text-white px-6 py-3 text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          Browse Compounds
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">Checkout</div>
        <h1 className="font-sans font-bold text-2xl text-primary tracking-tight">
          Your Cart ({itemCount()} item{itemCount() !== 1 ? 's' : ''})
        </h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.variantId} className="bg-surface border border-border p-4 flex gap-4">
              {/* Product placeholder */}
              <div className="w-20 h-20 bg-bg border border-border flex items-center justify-center flex-shrink-0">
                <span className="font-mono text-xs text-primary/30 text-center px-1">{item.productName.slice(0, 3)}</span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-primary text-sm">{item.productName}</p>
                    <p className="font-mono text-xs text-primary/50 mt-0.5">{item.variantName} — {item.sku}</p>
                  </div>
                  <button
                    onClick={() => removeItem(item.variantId)}
                    className="text-primary/30 hover:text-primary/70 transition-colors flex-shrink-0 text-xs"
                  >
                    Remove
                  </button>
                </div>

                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-border">
                    <button
                      onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                      className="px-3 py-1 text-sm text-primary hover:bg-bg transition-colors"
                    >
                      −
                    </button>
                    <span className="px-3 py-1 font-mono text-sm text-primary border-x border-border">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                      className="px-3 py-1 text-sm text-primary hover:bg-bg transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-mono text-sm font-medium text-primary">
                    {penceToDisplay(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* Shipping options */}
          <div className="bg-surface border border-border p-5">
            <h2 className="font-mono text-xs text-primary/50 uppercase tracking-widest mb-4">
              Shipping Method
            </h2>
            <div className="space-y-2">
              {SHIPPING_OPTIONS.map(option => (
                <label
                  key={option.id}
                  className={`flex items-center justify-between p-3 border cursor-pointer transition-colors ${
                    selectedShipping.id === option.id
                      ? 'border-primary bg-bg'
                      : 'border-border hover:border-primary/30'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      value={option.id}
                      checked={selectedShipping.id === option.id}
                      onChange={() => setSelectedShipping(option)}
                      className="accent-primary"
                    />
                    <div>
                      <p className="text-sm font-medium text-primary">{option.name}</p>
                      <p className="text-xs text-primary/50">{option.description} — {option.estimated_days}</p>
                    </div>
                  </div>
                  <span className="font-mono text-sm text-primary font-medium">
                    {penceToDisplay(option.price)}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Coupon */}
          <div className="bg-surface border border-border p-5">
            <h2 className="font-mono text-xs text-primary/50 uppercase tracking-widest mb-3">
              Discount Code
            </h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={e => { setCouponCode(e.target.value.toUpperCase()); setCouponError(''); setDiscount(0) }}
                placeholder="Enter code"
                className="flex-1 border border-border px-3 py-2 text-sm font-mono text-primary bg-bg placeholder:text-primary/30 focus:border-accent outline-none"
              />
              <button
                onClick={applyCoupon}
                className="border border-primary text-primary px-4 py-2 text-sm font-medium hover:bg-primary hover:text-white transition-colors"
              >
                Apply
              </button>
            </div>
            {couponError && (
              <p className="font-mono text-xs text-red-500 mt-2">{couponError}</p>
            )}
            {discount > 0 && (
              <p className="font-mono text-xs text-accent mt-2">
                ✓ Discount applied: -{penceToDisplay(discount)}
              </p>
            )}
          </div>
        </div>

        {/* Order summary */}
        <div>
          <div className="bg-surface border border-border p-5 sticky top-24">
            <h2 className="font-mono text-xs text-primary/50 uppercase tracking-widest mb-4">
              Order Summary
            </h2>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-primary/60">Subtotal</span>
                <span className="font-mono text-primary">{penceToDisplay(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-primary/60">Shipping</span>
                <span className="font-mono text-primary">{penceToDisplay(selectedShipping.price)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-accent">Discount</span>
                  <span className="font-mono text-accent">-{penceToDisplay(discount)}</span>
                </div>
              )}
            </div>

            <div className="border-t border-border pt-4 mb-5">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-primary">Total</span>
                <span className="font-mono font-bold text-xl text-primary">{penceToDisplay(grandTotal)}</span>
              </div>
              <p className="font-mono text-xs text-primary/40 mt-1">All prices include VAT</p>
            </div>

            <button
              onClick={handleCheckout}
              disabled={loading}
              className="w-full bg-primary text-white py-4 text-sm font-bold hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Redirecting to payment...' : 'Proceed to Payment →'}
            </button>

            <div className="mt-4 flex items-center justify-center gap-2">
              <svg className="w-4 h-4 text-primary/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="font-mono text-xs text-primary/30">Secure checkout via Stripe</span>
            </div>

            {/* Research disclaimer */}
            <div className="mt-4 border-t border-border pt-4">
              <p className="font-mono text-xs text-primary/40 text-center uppercase tracking-wide">
                Research Use Only
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
