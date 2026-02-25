import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import AddToCart from '@/components/AddToCart'
import { getProductBySlug, DEMO_PRODUCTS } from '@/lib/products'
import { penceToDisplay } from '@/lib/stripe'

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const product = await getProductBySlug(params.slug)
  if (!product) return { title: 'Product Not Found' }
  return {
    title: `${product.name} (${product.product_id})`,
    description: product.short_description,
  }
}

export async function generateStaticParams() {
  return DEMO_PRODUCTS.map(p => ({ slug: p.slug }))
}

export const revalidate = 60

export default async function ProductPage({
  params,
}: {
  params: { slug: string }
}) {
  const product = await getProductBySlug(params.slug)

  if (!product) notFound()

  const activeVariants = product.variants?.filter(v => v.active) || []
  const lowestPrice = activeVariants.length
    ? Math.min(...activeVariants.map(v => v.price))
    : null

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 font-mono text-xs text-primary/40 mb-8">
        <Link href="/" className="hover:text-accent transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-accent transition-colors">Products</Link>
        <span>/</span>
        <span className="text-primary/70">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left: Product info */}
        <div>
          {/* Product ID badge */}
          <div className="inline-block bg-bg border border-border px-3 py-1 font-mono text-xs text-primary/60 mb-4">
            {product.product_id}
          </div>

          <h1 className="font-sans font-bold text-3xl text-primary tracking-tight mb-2">
            {product.name}
          </h1>
          <p className="text-primary/60 mb-6 leading-relaxed">
            {product.short_description}
          </p>

          {/* Key data */}
          <div className="bg-bg border border-border p-5 mb-6">
            <div className="font-mono text-xs text-primary/40 uppercase tracking-widest mb-4">
              Analytical Data
            </div>
            <div className="space-y-2.5">
              {[
                { label: 'PURITY (HPLC)', value: product.purity, accent: true },
                { label: 'BATCH NO.', value: product.batch_number },
                product.molecular_formula && { label: 'FORMULA', value: product.molecular_formula },
                product.molecular_weight && { label: 'MOL. WEIGHT', value: `${product.molecular_weight}` },
                product.cas_number && { label: 'CAS NO.', value: product.cas_number },
                product.sequence && { label: 'SEQUENCE', value: product.sequence },
              ].filter(Boolean).map((row: any) => (
                <div key={row.label} className="flex justify-between items-start gap-4">
                  <span className="font-mono text-xs text-primary/40 flex-shrink-0">{row.label}</span>
                  <span className={`font-mono text-xs text-right break-all ${row.accent ? 'text-accent font-semibold' : 'text-primary'}`}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* COA Download */}
          {product.coa_url ? (
            <a
              href={product.coa_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-accent text-accent px-4 py-2 text-sm font-medium hover:bg-accent hover:text-white transition-colors mb-6"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Certificate of Analysis
            </a>
          ) : (
            <div className="border border-border p-3 mb-6 flex items-center gap-2">
              <svg className="w-4 h-4 text-primary/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="font-mono text-xs text-primary/50">
                COA available at{' '}
                <Link href="/lab-results" className="text-accent hover:underline">
                  lab-results
                </Link>
                {' '}— Batch: {product.batch_number}
              </span>
            </div>
          )}

          {/* Description */}
          <div>
            <h2 className="font-mono text-xs text-primary/40 uppercase tracking-widest mb-3">
              Product Information
            </h2>
            <div className="text-sm text-primary/70 leading-relaxed whitespace-pre-line">
              {product.description}
            </div>
          </div>
        </div>

        {/* Right: Add to cart */}
        <div>
          {/* Price */}
          {lowestPrice && (
            <div className="mb-6">
              <span className="font-mono text-xs text-primary/40 uppercase tracking-widest block mb-1">
                Starting from
              </span>
              <span className="font-sans font-bold text-4xl text-primary tracking-tight">
                {penceToDisplay(lowestPrice)}
              </span>
            </div>
          )}

          <AddToCart product={product} variants={activeVariants} />

          {/* Storage & shipping info */}
          <div className="mt-6 space-y-3">
            <div className="flex items-start gap-3 py-3 border-b border-border">
              <svg className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <div>
                <p className="text-sm font-medium text-primary">UK Tracked Shipping</p>
                <p className="text-xs text-primary/50">Dispatched within 48 hours — discreet packaging</p>
              </div>
            </div>
            <div className="flex items-start gap-3 py-3 border-b border-border">
              <svg className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-sm font-medium text-primary">HPLC Verified — {product.purity} Purity</p>
                <p className="text-xs text-primary/50">Batch {product.batch_number} — COA included</p>
              </div>
            </div>
            <div className="flex items-start gap-3 py-3">
              <svg className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <div>
                <p className="text-sm font-medium text-primary">Secure Checkout</p>
                <p className="text-xs text-primary/50">SSL encrypted — Stripe payment processing in GBP</p>
              </div>
            </div>
          </div>

          {/* Storage recommendation */}
          <div className="mt-4 bg-bg border border-border p-4">
            <p className="font-mono text-xs text-primary/40 uppercase tracking-widest mb-2">Storage</p>
            <p className="text-xs text-primary/70">
              Store lyophilised peptide at <strong className="font-mono">-20°C</strong>.
              Upon reconstitution, use within manufacturer guidance.
              Keep away from light and moisture.
            </p>
          </div>

          {/* Disclaimer */}
          <div className="mt-4 bg-accent-light border border-accent/20 p-3">
            <p className="font-mono text-xs text-accent font-semibold uppercase tracking-wide mb-1">
              Research Use Only
            </p>
            <p className="text-xs text-primary/60 leading-relaxed">
              This compound is for in-vitro research and laboratory use only.
              Not intended for human consumption, veterinary use, or as a food supplement.
              By purchasing you confirm you are a qualified researcher aged 18+.
            </p>
          </div>
        </div>
      </div>

      {/* Related products */}
      <div className="mt-16 border-t border-border pt-10">
        <h2 className="font-sans font-bold text-xl text-primary tracking-tight mb-6">
          Other Research Compounds
        </h2>
        <div className="flex flex-wrap gap-3">
          {DEMO_PRODUCTS
            .filter(p => p.slug !== product.slug)
            .slice(0, 4)
            .map(p => (
              <Link
                key={p.id}
                href={`/products/${p.slug}`}
                className="border border-border px-4 py-2 text-sm font-medium text-primary hover:border-accent hover:text-accent transition-colors"
              >
                <span className="font-mono text-xs text-primary/40 mr-2">{p.product_id}</span>
                {p.name}
              </Link>
            ))
          }
        </div>
      </div>
    </div>
  )
}
