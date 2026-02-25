import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Aceso Peptides',
  description: 'Learn about Aceso Peptides — UK-based research compound supplier committed to analytical precision and scientific transparency.',
}

const standards = [
  {
    label: 'HPLC ANALYSIS',
    title: 'High-Performance Liquid Chromatography',
    desc: 'Every compound undergoes HPLC analysis to verify purity percentage and confirm compound identity against reference standards. Minimum 98% purity guaranteed.',
  },
  {
    label: 'MASS SPEC',
    title: 'Mass Spectrometry Verification',
    desc: 'Mass spectrometry confirms molecular weight and molecular formula, providing definitive evidence of compound integrity and sequence accuracy.',
  },
  {
    label: 'THIRD PARTY',
    title: 'Independent Laboratory Testing',
    desc: 'All testing is performed at independent, accredited UK laboratories with no affiliation to Aceso Peptides, ensuring unbiased analytical results.',
  },
  {
    label: 'DOCUMENTATION',
    title: 'Batch-Level COA Documentation',
    desc: 'Every batch receives a unique batch number and full Certificate of Analysis. COAs are publicly available via our lab results portal.',
  },
]

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-border py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="font-mono text-xs text-accent uppercase tracking-widest mb-3">About</div>
            <h1 className="font-sans font-bold text-4xl text-primary tracking-tight mb-6">
              Precision Compounds<br />for Serious Research
            </h1>
            <p className="text-lg text-primary/60 leading-relaxed">
              Aceso Peptides exists to solve a real problem in the UK research community: the shortage
              of reliably pure, analytically verified peptide compounds with transparent documentation.
              We supply exclusively to qualified researchers who demand data, not marketing claims.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="font-mono text-xs text-accent uppercase tracking-widest mb-3">Our Mission</div>
              <h2 className="font-sans font-bold text-2xl text-primary tracking-tight mb-4">
                Data-Forward Research Supply
              </h2>
              <div className="space-y-4 text-sm text-primary/70 leading-relaxed">
                <p>
                  The peptide research market is full of noise. Supplier claims are often unverifiable,
                  documentation is absent or inadequate, and purity levels are frequently overstated.
                  We built Aceso Peptides as the antidote to this — a supply partner that leads with
                  analytical data and provides the documentation researchers actually need.
                </p>
                <p>
                  Every compound we list has a batch number, a Certificate of Analysis from an independent
                  accredited laboratory, and a verified purity percentage confirmed by HPLC. We don't
                  list anything we can't document.
                </p>
                <p>
                  We operate under strict UK regulatory guidelines. All compounds are sold exclusively
                  for laboratory research purposes and are not intended for human consumption,
                  veterinary use, or any food-related application.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-bg border border-border p-5">
                <div className="font-mono text-xs text-primary/40 uppercase tracking-widest mb-3">
                  Company Data
                </div>
                <div className="space-y-2.5">
                  {[
                    { label: 'JURISDICTION', value: 'England & Wales' },
                    { label: 'SUPPLY TYPE', value: 'Research only — B2B/B2R' },
                    { label: 'QUALITY STD.', value: 'HPLC + MS verified' },
                    { label: 'MIN. PURITY', value: '≥98% guaranteed', accent: true },
                    { label: 'TESTING', value: 'Third-party accredited labs' },
                    { label: 'SHIPPING', value: 'UK only — tracked & discreet' },
                    { label: 'CURRENCY', value: 'GBP (£)' },
                  ].map(row => (
                    <div key={row.label} className="flex justify-between items-center py-1.5 border-b border-border/60 last:border-0">
                      <span className="font-mono text-xs text-primary/40">{row.label}</span>
                      <span className={`font-mono text-xs font-medium ${row.accent ? 'text-accent' : 'text-primary'}`}>
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality standards */}
      <section className="py-16 border-b border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">Quality Standards</div>
            <h2 className="font-sans font-bold text-3xl text-primary tracking-tight">
              Our Testing Protocol
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {standards.map(s => (
              <div key={s.label} className="border border-border p-6">
                <div className="font-mono text-xs text-accent uppercase tracking-widest mb-3">
                  {s.label}
                </div>
                <h3 className="font-sans font-bold text-lg text-primary mb-2">{s.title}</h3>
                <p className="text-sm text-primary/70 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lab process */}
      <section className="py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">Process</div>
            <h2 className="font-sans font-bold text-2xl text-primary tracking-tight">
              From Synthesis to Shipment
            </h2>
          </div>
          <div className="max-w-3xl mx-auto">
            {[
              { step: '01', title: 'Synthesis & Source Verification', desc: 'Compounds are sourced from verified synthesis partners with documented manufacturing processes and raw material traceability.' },
              { step: '02', title: 'Independent HPLC Testing', desc: 'Each batch is sent to an independent, accredited UK laboratory for High-Performance Liquid Chromatography purity analysis.' },
              { step: '03', title: 'Mass Spectrometry Confirmation', desc: 'Mass spectrometry analysis confirms molecular weight and compound identity, cross-referenced against reference standards.' },
              { step: '04', title: 'COA Generation & Batch Tagging', desc: 'A unique batch number is assigned and Certificate of Analysis is generated, documenting all analytical results.' },
              { step: '05', title: 'Lyophilisation & Packaging', desc: 'Compounds are freeze-dried and dispensed under controlled conditions into clearly labelled vials with batch identification.' },
              { step: '06', title: 'Secure Dispatch', desc: 'Orders are packed discreetly and dispatched via tracked Royal Mail or DPD courier services throughout the UK.' },
            ].map((item, i) => (
              <div key={item.step} className={`flex gap-6 pb-8 ${i < 5 ? 'border-b border-border mb-8' : ''}`}>
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 bg-primary text-white flex items-center justify-center font-mono text-xs font-bold">
                    {item.step}
                  </div>
                </div>
                <div>
                  <h3 className="font-sans font-bold text-base text-primary mb-1">{item.title}</h3>
                  <p className="text-sm text-primary/60 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border border-border p-6 bg-surface">
            <div>
              <h3 className="font-sans font-bold text-lg text-primary">Ready to place a research order?</h3>
              <p className="text-sm text-primary/60 mt-1">HPLC-verified compounds dispatched within 48 hours.</p>
            </div>
            <div className="flex gap-3 flex-shrink-0">
              <Link
                href="/products"
                className="bg-primary text-white px-5 py-2.5 text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                Browse Compounds
              </Link>
              <Link
                href="/contact"
                className="border border-border text-primary px-5 py-2.5 text-sm font-medium hover:bg-bg transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
