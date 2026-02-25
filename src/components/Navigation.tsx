'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useCartStore } from '@/lib/cart-store'

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const itemCount = useCartStore(s => s.itemCount())

  return (
    <nav className="bg-surface border-b border-border sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="flex flex-col leading-none">
              <span className="font-sans font-bold text-xl text-primary tracking-tight">
                ACESO<sup className="text-accent text-sm">●</sup>
              </span>
              <span className="font-mono text-[10px] text-primary/60 tracking-widest uppercase">
                PEPTIDES / UK
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/products" className="text-sm font-medium text-primary hover:text-accent transition-colors">
              Products
            </Link>
            <Link href="/lab-results" className="text-sm font-medium text-primary hover:text-accent transition-colors">
              Lab Results
            </Link>
            <Link href="/about" className="text-sm font-medium text-primary hover:text-accent transition-colors">
              About
            </Link>
            <Link href="/faq" className="text-sm font-medium text-primary hover:text-accent transition-colors">
              FAQ
            </Link>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <Link
              href="/account"
              className="hidden md:flex text-sm font-medium text-primary hover:text-accent transition-colors"
            >
              Account
            </Link>

            {/* Cart */}
            <Link
              href="/checkout"
              className="relative flex items-center gap-2 bg-primary text-white px-4 py-2 text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Cart
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-mono">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-surface">
          <div className="px-4 py-4 space-y-3">
            {[
              ['Products', '/products'],
              ['Lab Results', '/lab-results'],
              ['About', '/about'],
              ['FAQ', '/faq'],
              ['Contact', '/contact'],
              ['Account', '/account'],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-medium text-primary hover:text-accent py-1"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
