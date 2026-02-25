'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useCartStore } from '@/lib/cart-store'

export default function CheckoutSuccessPage() {
  const clearCart = useCartStore(s => s.clearCart)
  const [cleared, setCleared] = useState(false)

  useEffect(() => {
    if (!cleared) {
      clearCart()
      setCleared(true)
    }
  }, [clearCart, cleared])

  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      {/* Success icon */}
      <div className="w-16 h-16 rounded-full bg-accent-light border border-accent/30 flex items-center justify-center mx-auto mb-6">
        <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">
        Payment Confirmed
      </div>
      <h1 className="font-sans font-bold text-3xl text-primary tracking-tight mb-4">
        Order Placed Successfully
      </h1>
      <p className="text-primary/60 mb-8 leading-relaxed">
        Thank you for your order. A confirmation email has been sent to your email address.
        Your research compounds will be dispatched within 48 hours.
      </p>

      {/* Info cards */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8 text-left">
        {[
          {
            title: 'Order Confirmed',
            desc: 'Payment processed securely via Stripe. Check your email for your order reference.',
            icon: (
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ),
          },
          {
            title: 'Dispatched in 48hrs',
            desc: 'Your compounds will be dispatched within 48 business hours via tracked delivery.',
            icon: (
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            ),
          },
          {
            title: 'COA Available',
            desc: 'Certificates of Analysis for your batch are available in our lab results database.',
            icon: (
              <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            ),
          },
        ].map(card => (
          <div key={card.title} className="bg-surface border border-border p-4">
            <div className="w-8 h-8 rounded-full bg-accent-light border border-accent/20 flex items-center justify-center mb-3">
              {card.icon}
            </div>
            <h3 className="text-sm font-semibold text-primary mb-1">{card.title}</h3>
            <p className="text-xs text-primary/60 leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/account"
          className="bg-primary text-white px-6 py-3 text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          View Order History
        </Link>
        <Link
          href="/products"
          className="border border-primary text-primary px-6 py-3 text-sm font-semibold hover:bg-primary hover:text-white transition-colors"
        >
          Continue Shopping
        </Link>
        <Link
          href="/lab-results"
          className="border border-border text-primary/70 px-6 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
        >
          View Lab Results
        </Link>
      </div>
    </div>
  )
}
