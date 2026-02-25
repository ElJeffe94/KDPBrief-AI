import type { Metadata } from 'next'
import { DEMO_PRODUCTS } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Lab Results & Certificates of Analysis',
  description: 'View Certificates of Analysis for all Aceso Peptides research compounds. HPLC and mass spectrometry results per batch.',
}

export default function LabResultsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10 border-b border-border pb-6">
        <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">Analytical Data</div>
        <h1 className="font-sans font-bold text-3xl text-primary tracking-tight mb-2">
          Lab Results & COAs
        </h1>
        <p className="text-primary/60 text-sm max-w-2xl">
          Certificates of Analysis for all Aceso Peptides compounds, organised by batch number.
          All testing performed by independent accredited UK laboratories.
          Results include HPLC purity analysis and mass spectrometry confirmation.
        </p>
      </div>

      {/* Testing methodology */}
      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {[
          {
            label: 'HPLC',
            title: 'Purity Analysis',
            desc: 'High-Performance Liquid Chromatography confirms purity percentage and compound identity.',
          },
          {
            label: 'MS',
            title: 'Mass Spectrometry',
            desc: 'Molecular weight and formula verification against certified reference standards.',
          },
          {
            label: 'THIRD PARTY',
            title: 'Independent Testing',
            desc: 'All testing performed at accredited, independent UK laboratories with no supplier affiliation.',
          },
        ].map(m => (
          <div key={m.label} className="bg-surface border border-border p-4">
            <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">{m.label}</div>
            <h3 className="font-sans font-bold text-sm text-primary mb-1">{m.title}</h3>
            <p className="text-xs text-primary/60 leading-relaxed">{m.desc}</p>
          </div>
        ))}
      </div>

      {/* COA table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-bg border border-border">
              <th className="px-4 py-3 text-left font-mono text-xs text-primary/50 uppercase tracking-widest">Product ID</th>
              <th className="px-4 py-3 text-left font-mono text-xs text-primary/50 uppercase tracking-widest">Compound</th>
              <th className="px-4 py-3 text-left font-mono text-xs text-primary/50 uppercase tracking-widest">Batch No.</th>
              <th className="px-4 py-3 text-left font-mono text-xs text-primary/50 uppercase tracking-widest">Purity (HPLC)</th>
              <th className="px-4 py-3 text-left font-mono text-xs text-primary/50 uppercase tracking-widest">Formula</th>
              <th className="px-4 py-3 text-left font-mono text-xs text-primary/50 uppercase tracking-widest">Mol. Weight</th>
              <th className="px-4 py-3 text-left font-mono text-xs text-primary/50 uppercase tracking-widest">COA</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {DEMO_PRODUCTS.map(product => (
              <tr key={product.id} className="bg-surface hover:bg-bg transition-colors">
                <td className="px-4 py-4">
                  <span className="font-mono text-xs text-primary/60">{product.product_id}</span>
                </td>
                <td className="px-4 py-4">
                  <a
                    href={`/products/${product.slug}`}
                    className="font-medium text-sm text-primary hover:text-accent transition-colors"
                  >
                    {product.name}
                  </a>
                </td>
                <td className="px-4 py-4">
                  <span className="font-mono text-xs text-primary">{product.batch_number}</span>
                </td>
                <td className="px-4 py-4">
                  <span className="font-mono text-xs text-accent font-semibold">{product.purity}</span>
                </td>
                <td className="px-4 py-4">
                  <span className="font-mono text-xs text-primary/70">{product.molecular_formula || '—'}</span>
                </td>
                <td className="px-4 py-4">
                  <span className="font-mono text-xs text-primary/70">{product.molecular_weight || '—'}</span>
                </td>
                <td className="px-4 py-4">
                  {product.coa_url ? (
                    <a
                      href={product.coa_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-accent text-accent px-3 py-1 text-xs font-mono hover:bg-accent hover:text-white transition-colors"
                    >
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-primary/30">On request</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Note */}
      <div className="mt-8 bg-accent-light border border-accent/20 p-4">
        <p className="font-mono text-xs text-accent font-semibold uppercase tracking-wide mb-1">
          Certificate of Analysis Policy
        </p>
        <p className="text-xs text-primary/70 leading-relaxed">
          Certificates of Analysis are generated per batch by our independent testing laboratory.
          COAs are available for download directly from this page. For specific batch documentation
          not shown above, or for additional analytical data, contact{' '}
          <a href="mailto:orders@acesopeptides.co.uk" className="text-accent underline">
            orders@acesopeptides.co.uk
          </a>.
          All data presented is accurate as of the test date specified in the COA.
        </p>
      </div>
    </div>
  )
}
