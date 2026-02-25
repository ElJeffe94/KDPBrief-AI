import Link from 'next/link'
import { Product } from '@/lib/types'
import { penceToDisplay } from '@/lib/stripe'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const lowestPrice = product.variants
    ? Math.min(...product.variants.filter(v => v.active).map(v => v.price))
    : null

  const inStock = product.variants
    ? product.variants.some(v => v.active && v.stock_quantity > 0)
    : false

  const lowStock = product.variants
    ? product.variants.some(v => v.active && v.stock_quantity > 0 && v.stock_quantity <= v.low_stock_threshold)
    : false

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="bg-surface border border-border hover:border-accent/40 transition-all duration-200 h-full flex flex-col">
        {/* Image placeholder / product visual */}
        <div className="bg-bg aspect-square flex items-center justify-center border-b border-border group-hover:bg-accent-light transition-colors">
          <div className="text-center p-6">
            <div className="font-mono text-xs text-primary/40 uppercase tracking-widest mb-2">
              {product.product_id}
            </div>
            <div className="font-mono text-3xl font-bold text-primary/10 tracking-tight">
              {product.name.split(' ')[0]}
            </div>
            {product.molecular_formula && (
              <div className="font-mono text-xs text-accent/60 mt-2">
                {product.molecular_formula}
              </div>
            )}
          </div>
        </div>

        {/* Card body */}
        <div className="p-4 flex flex-col flex-1">
          {/* Product ID + purity */}
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-xs text-primary/50">{product.product_id}</span>
            <span className="font-mono text-xs text-accent font-medium">{product.purity} purity</span>
          </div>

          {/* Name */}
          <h3 className="font-sans font-bold text-primary text-base tracking-tight mb-1 group-hover:text-accent transition-colors">
            {product.name}
          </h3>

          {/* Short description */}
          <p className="text-xs text-primary/60 leading-relaxed mb-3 flex-1">
            {product.short_description}
          </p>

          {/* Batch */}
          <div className="font-mono text-xs text-primary/40 mb-3">
            Batch: {product.batch_number}
          </div>

          {/* Stock + Price */}
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex items-center gap-1.5">
              <div className={`w-1.5 h-1.5 rounded-full ${
                !inStock ? 'bg-red-400' : lowStock ? 'bg-amber-400' : 'bg-accent'
              }`} />
              <span className="font-mono text-xs text-primary/60">
                {!inStock ? 'Out of stock' : lowStock ? 'Low stock' : 'In stock'}
              </span>
            </div>
            {lowestPrice && (
              <span className="font-mono text-sm font-medium text-primary">
                From {penceToDisplay(lowestPrice)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
