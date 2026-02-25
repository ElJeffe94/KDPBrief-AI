import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import TrustBadges from '@/components/TrustBadges'
import { getFeaturedProducts, DEMO_PRODUCTS } from '@/lib/products'

const stats = [
  { value: '≥98%', label: 'Min. Purity', mono: true },
  { value: '100%', label: 'HPLC Tested', mono: true },
  { value: '48hr', label: 'UK Dispatch', mono: true },
  { value: 'COA', label: 'Per Batch', mono: true },
]

const faqs = [
  {
    q: 'What purity levels do your peptides have?',
    a: 'All Aceso Peptides compounds are tested via HPLC (High-Performance Liquid Chromatography) with a minimum purity of 98%. Most compounds exceed 99% purity. Full Certificates of Analysis are available for every batch.',
  },
  {
    q: 'Are these compounds for human use?',
    a: 'No. All compounds supplied by Aceso Peptides are strictly for in-vitro and laboratory research purposes only. They are not intended for human or veterinary use, food additive use, or any other non-research application.',
  },
  {
    q: 'Who can purchase from Aceso Peptides?',
    a: 'Our compounds are sold exclusively to qualified researchers, academics, and laboratory professionals aged 18 and over. By purchasing you confirm you meet these criteria.',
  },
  {
    q: 'What is your shipping policy?',
    a: 'We ship within the UK only using Royal Mail Tracked or DPD services. Orders placed before 2pm on business days are typically dispatched same day. All shipments are discreetly packaged.',
  },
  {
    q: 'How should research compounds be stored?',
    a: 'Lyophilised (freeze-dried) peptides should be stored at -20°C when not in use. Upon reconstitution, the solution should be used within the timeframe specified in the product documentation.',
  },
]

export default async function HomePage() {
  let featuredProducts = []
  try {
    featuredProducts = await getFeaturedProducts()
  } catch {
    featuredProducts = DEMO_PRODUCTS.filter(p => p.featured)
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Headline */}
            <div>
              <div className="font-mono text-xs text-accent uppercase tracking-widest mb-4">
                UK Research Supply
              </div>
              <h1 className="font-sans font-bold text-4xl lg:text-5xl xl:text-6xl text-primary tracking-tight leading-tight mb-6">
                Precision{' '}
                <span className="text-accent">Research</span>{' '}
                Compounds
              </h1>
              <p className="text-lg text-primary/60 leading-relaxed mb-8 max-w-lg">
                HPLC-verified peptides supplied to UK researchers. Every batch independently tested,
                certificate of analysis included. Strict research-only supply.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/products"
                  className="bg-primary text-white px-6 py-3 text-sm font-semibold hover:bg-primary/90 transition-colors text-center"
                >
                  Browse Compounds
                </Link>
                <Link
                  href="/lab-results"
                  className="border border-primary text-primary px-6 py-3 text-sm font-semibold hover:bg-primary hover:text-white transition-colors text-center"
                >
                  View Lab Results
                </Link>
              </div>

              {/* Research disclaimer */}
              <div className="mt-8 flex items-start gap-2">
                <svg className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="font-mono text-xs text-primary/40">
                  For research purposes only. Not for human consumption.
                  All compounds supplied exclusively to verified UK researchers.
                </p>
              </div>
            </div>

            {/* Right: Product preview grid */}
            <div className="relative">
              <div className="bg-surface border border-border p-6">
                <div className="font-mono text-xs text-primary/40 uppercase tracking-widest mb-4 border-b border-border pb-3">
                  Current Stock — February 2026
                </div>
                <div className="space-y-3">
                  {DEMO_PRODUCTS.map((product) => {
                    const lowestPrice = product.variants
                      ? Math.min(...product.variants.map(v => v.price))
                      : 0
                    const inStock = product.variants?.some(v => v.stock_quantity > 0) ?? false
                    return (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        className="flex items-center justify-between py-2 border-b border-border/60 last:border-0 hover:text-accent transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${inStock ? 'bg-accent' : 'bg-red-400'}`} />
                          <div>
                            <span className="font-mono text-xs text-primary/40 block">{product.product_id}</span>
                            <span className="text-sm font-medium text-primary group-hover:text-accent transition-colors">{product.name}</span>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0 ml-4">
                          <span className="font-mono text-xs text-accent block">{product.purity}</span>
                          <span className="font-mono text-xs text-primary/60">
                            From £{(lowestPrice / 100).toFixed(2)}
                          </span>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-surface border-b border-border py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-border">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center px-4">
                <div className={`text-2xl font-bold text-primary mb-1 ${stat.mono ? 'font-mono' : 'font-sans'}`}>
                  {stat.value}
                </div>
                <div className="font-mono text-xs text-primary/40 uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <TrustBadges />

      {/* Featured Products */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">
                Featured Compounds
              </div>
              <h2 className="font-sans font-bold text-3xl text-primary tracking-tight">
                Most-Ordered Peptides
              </h2>
            </div>
            <Link
              href="/products"
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-primary hover:text-accent transition-colors"
            >
              View all
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent transition-colors"
            >
              View all compounds
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Quality Section */}
      <section className="py-16 border-b border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="font-mono text-xs text-accent uppercase tracking-widest mb-3">
                Quality Standards
              </div>
              <h2 className="font-sans font-bold text-3xl text-primary tracking-tight mb-6">
                Lab-Verified.<br />Data-Transparent.
              </h2>
              <div className="space-y-4">
                {[
                  { title: 'HPLC Analysis', desc: 'Every batch undergoes High-Performance Liquid Chromatography analysis to confirm purity and compound identity.' },
                  { title: 'Mass Spectrometry', desc: 'Molecular weight confirmation via mass spectrometry ensures compound integrity and sequence verification.' },
                  { title: 'Third-Party Testing', desc: 'All compounds are independently tested at accredited UK laboratories, removing any potential bias.' },
                  { title: 'Batch Traceability', desc: 'Every vial carries a unique batch number traceable to full analytical documentation in our COA database.' },
                ].map(item => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-5 h-5 rounded-full bg-accent-light border border-accent/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-accent" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-primary mb-0.5">{item.title}</h3>
                      <p className="text-sm text-primary/60 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/lab-results"
                className="inline-flex items-center gap-2 mt-6 border border-primary text-primary px-5 py-2.5 text-sm font-medium hover:bg-primary hover:text-white transition-colors"
              >
                View All Lab Results
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Analytical data card */}
            <div className="bg-bg border border-border p-6">
              <div className="font-mono text-xs text-primary/40 uppercase tracking-widest mb-4">
                Sample COA Data — ACE-001
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Compound', value: 'BPC-157' },
                  { label: 'Batch No.', value: 'ACE-001-B240115' },
                  { label: 'Purity (HPLC)', value: '99.1%', accent: true },
                  { label: 'MW Confirmed', value: '1419.53 g/mol' },
                  { label: 'Sequence', value: 'GEPPPGKPADDAGLV' },
                  { label: 'CAS Number', value: '137525-51-0' },
                  { label: 'Storage', value: '-20°C lyophilised' },
                  { label: 'Test Method', value: 'HPLC / MS' },
                ].map(row => (
                  <div key={row.label} className="flex justify-between items-center py-2 border-b border-border/60 last:border-0">
                    <span className="font-mono text-xs text-primary/50">{row.label}</span>
                    <span className={`font-mono text-xs font-medium ${row.accent ? 'text-accent' : 'text-primary'}`}>
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">FAQ</div>
            <h2 className="font-sans font-bold text-3xl text-primary tracking-tight">
              Common Questions
            </h2>
          </div>
          <div className="space-y-0 divide-y divide-border border border-border">
            {faqs.map((faq, i) => (
              <details key={i} className="group">
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none hover:bg-bg transition-colors">
                  <span className="font-sans font-medium text-primary text-sm pr-4">{faq.q}</span>
                  <svg className="w-4 h-4 text-primary/40 flex-shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5">
                  <p className="text-sm text-primary/70 leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link href="/faq" className="text-sm text-accent hover:underline font-medium">
              View all FAQs →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="font-mono text-xs text-accent uppercase tracking-widest mb-3">
            Start Your Research
          </div>
          <h2 className="font-sans font-bold text-3xl text-white tracking-tight mb-4">
            Ready to Order?
          </h2>
          <p className="text-white/60 mb-8 max-w-lg mx-auto text-sm leading-relaxed">
            Browse our full catalogue of HPLC-verified research compounds. All orders dispatched within 48 hours from our UK facility.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/products"
              className="bg-accent text-white px-6 py-3 text-sm font-semibold hover:bg-accent/90 transition-colors"
            >
              Browse All Compounds
            </Link>
            <Link
              href="/contact"
              className="border border-white/30 text-white px-6 py-3 text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
          <p className="font-mono text-xs text-white/30 mt-6 uppercase tracking-wide">
            For Research Purposes Only — Not for Human Consumption
          </p>
        </div>
      </section>
    </div>
  )
}
