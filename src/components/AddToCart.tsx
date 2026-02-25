'use client'

import { useState } from 'react'
import { useCartStore } from '@/lib/cart-store'
import { Variant, Product } from '@/lib/types'
import { penceToDisplay } from '@/lib/stripe'

interface AddToCartProps {
  product: Product
  variants: Variant[]
}

export default function AddToCart({ product, variants }: AddToCartProps) {
  const activeVariants = variants.filter(v => v.active)
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(
    activeVariants.length > 0 ? activeVariants[0] : null
  )
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const addItem = useCartStore(s => s.addItem)

  const handleAddToCart = () => {
    if (!selectedVariant) return

    addItem({
      variantId: selectedVariant.id,
      productId: product.id,
      productName: product.name,
      variantName: selectedVariant.name,
      price: selectedVariant.price,
      quantity,
      imageUrl: product.image_url,
      sku: selectedVariant.sku,
    })

    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (!activeVariants.length) {
    return (
      <div className="border border-border p-4 text-center">
        <p className="font-mono text-sm text-primary/50">OUT_OF_STOCK</p>
        <p className="text-xs text-primary/40 mt-1">Contact us to be notified when back in stock</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Variant selector */}
      <div>
        <label className="font-mono text-xs text-primary/50 uppercase tracking-widest block mb-2">
          Select Size / Concentration
        </label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {activeVariants.map(variant => (
            <button
              key={variant.id}
              onClick={() => setSelectedVariant(variant)}
              className={`border p-3 text-left transition-colors ${
                selectedVariant?.id === variant.id
                  ? 'border-primary bg-primary text-white'
                  : 'border-border hover:border-primary/40'
              }`}
            >
              <div className={`font-mono text-sm font-medium ${
                selectedVariant?.id === variant.id ? 'text-white' : 'text-primary'
              }`}>
                {variant.name}
              </div>
              <div className={`font-mono text-xs mt-0.5 ${
                selectedVariant?.id === variant.id ? 'text-white/70' : 'text-primary/60'
              }`}>
                {penceToDisplay(variant.price)}
              </div>
              {variant.stock_quantity <= variant.low_stock_threshold && variant.stock_quantity > 0 && (
                <div className="font-mono text-xs text-amber-500 mt-0.5">
                  Low stock
                </div>
              )}
              {variant.stock_quantity === 0 && (
                <div className="font-mono text-xs text-red-400 mt-0.5">
                  Out of stock
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div>
        <label className="font-mono text-xs text-primary/50 uppercase tracking-widest block mb-2">
          Quantity
        </label>
        <div className="flex items-center border border-border w-32">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-3 py-2 text-primary hover:bg-bg transition-colors font-mono"
          >
            −
          </button>
          <span className="flex-1 text-center font-mono text-sm text-primary">{quantity}</span>
          <button
            onClick={() => setQuantity(Math.min(10, quantity + 1))}
            className="px-3 py-2 text-primary hover:bg-bg transition-colors font-mono"
          >
            +
          </button>
        </div>
      </div>

      {/* Total */}
      {selectedVariant && (
        <div className="flex items-center justify-between border-t border-border pt-4">
          <span className="font-mono text-xs text-primary/50 uppercase">Total</span>
          <span className="font-mono text-xl font-bold text-primary">
            {penceToDisplay(selectedVariant.price * quantity)}
          </span>
        </div>
      )}

      {/* Add to cart */}
      <button
        onClick={handleAddToCart}
        disabled={!selectedVariant || selectedVariant.stock_quantity === 0}
        className={`w-full py-4 text-sm font-bold transition-all duration-200 ${
          added
            ? 'bg-accent text-white'
            : 'bg-primary text-white hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed'
        }`}
      >
        {added ? '✓ Added to Cart' : 'Add to Cart'}
      </button>
    </div>
  )
}
