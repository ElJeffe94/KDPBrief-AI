import type { Metadata } from 'next'
import ProductCard from '@/components/ProductCard'
import { getProducts, DEMO_CATEGORIES, DEMO_PRODUCTS } from '@/lib/products'
import { Product } from '@/lib/types'

export const metadata: Metadata = {
  title: 'Research Peptides',
  description: 'Browse our full catalogue of HPLC-verified research peptides. BPC-157, TB-500, Sermorelin, GHRPs and more. UK supply only.',
}

export const revalidate = 60

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string; search?: string }
}) {
  let products: Product[] = []
  try {
    products = await getProducts()
  } catch {
    products = DEMO_PRODUCTS
  }

  const categories = DEMO_CATEGORIES

  // Filter
  const filtered = products.filter(p => {
    const matchesCategory = !searchParams.category ||
      p.category?.slug === searchParams.category ||
      p.category_id === searchParams.category
    const matchesSearch = !searchParams.search ||
      p.name.toLowerCase().includes(searchParams.search.toLowerCase()) ||
      p.product_id.toLowerCase().includes(searchParams.search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8 border-b border-border pb-6">
        <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">
          Research Compounds
        </div>
        <h1 className="font-sans font-bold text-3xl text-primary tracking-tight mb-2">
          All Peptides
        </h1>
        <p className="text-primary/60 text-sm max-w-xl">
          HPLC-verified research compounds. All batches independently tested with COA documentation.
          For research purposes only.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar filters */}
        <aside className="lg:w-56 flex-shrink-0">
          <div className="bg-surface border border-border p-4 sticky top-24">
            <h2 className="font-mono text-xs text-primary/50 uppercase tracking-widest mb-4">
              Filter by Category
            </h2>
            <div className="space-y-1">
              <a
                href="/products"
                className={`block px-3 py-2 text-sm transition-colors ${
                  !searchParams.category
                    ? 'bg-primary text-white font-medium'
                    : 'text-primary/70 hover:text-primary hover:bg-bg'
                }`}
              >
                All Compounds
                <span className="font-mono text-xs ml-2 opacity-60">({products.length})</span>
              </a>
              {categories.map(cat => {
                const count = products.filter(p => p.category_id === cat.id || p.category?.slug === cat.slug).length
                return (
                  <a
                    key={cat.id}
                    href={`/products?category=${cat.slug}`}
                    className={`block px-3 py-2 text-sm transition-colors ${
                      searchParams.category === cat.slug
                        ? 'bg-primary text-white font-medium'
                        : 'text-primary/70 hover:text-primary hover:bg-bg'
                    }`}
                  >
                    {cat.name}
                    <span className="font-mono text-xs ml-2 opacity-60">({count})</span>
                  </a>
                )
              })}
            </div>

            {/* Search */}
            <div className="mt-6">
              <h2 className="font-mono text-xs text-primary/50 uppercase tracking-widest mb-3">
                Search
              </h2>
              <form method="get" action="/products">
                {searchParams.category && (
                  <input type="hidden" name="category" value={searchParams.category} />
                )}
                <input
                  type="text"
                  name="search"
                  defaultValue={searchParams.search || ''}
                  placeholder="Search compounds..."
                  className="w-full border border-border px-3 py-2 text-sm text-primary bg-bg placeholder:text-primary/30 focus:border-accent focus:ring-0 outline-none"
                />
                <button
                  type="submit"
                  className="w-full mt-2 bg-primary text-white py-2 text-xs font-medium hover:bg-primary/90 transition-colors"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        </aside>

        {/* Products grid */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-16 border border-border bg-surface">
              <div className="font-mono text-xs text-primary/40 uppercase mb-2">No Results</div>
              <p className="text-primary/60">No compounds found matching your criteria.</p>
              <a href="/products" className="mt-4 inline-block text-sm text-accent hover:underline">
                Clear filters
              </a>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4">
                <p className="font-mono text-xs text-primary/40">
                  {filtered.length} compound{filtered.length !== 1 ? 's' : ''} found
                </p>
              </div>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}

          {/* Legal notice */}
          <div className="mt-10 bg-accent-light border border-accent/20 p-4">
            <p className="font-mono text-xs text-accent font-semibold uppercase tracking-wide mb-1">
              Research Use Only
            </p>
            <p className="text-xs text-primary/60">
              All compounds listed are for laboratory and research purposes only.
              Not intended for human or veterinary use. By purchasing you confirm you are a
              qualified researcher aged 18 or over.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
