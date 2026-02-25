import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Common questions about Aceso Peptides research compounds, ordering, shipping, and usage guidelines.',
}

const faqCategories = [
  {
    category: 'Products & Quality',
    faqs: [
      {
        q: 'What purity level do your compounds have?',
        a: 'All Aceso Peptides compounds are tested via HPLC (High-Performance Liquid Chromatography) and have a minimum purity of 98%. Most compounds exceed 99% purity. The exact purity percentage for each batch is documented in the Certificate of Analysis.',
      },
      {
        q: 'How are your compounds tested?',
        a: 'All compounds undergo HPLC purity analysis and mass spectrometry confirmation at independent, accredited UK laboratories. Testing is performed by third parties with no affiliation to Aceso Peptides, ensuring objective analytical results.',
      },
      {
        q: 'What is a Certificate of Analysis (COA)?',
        a: 'A Certificate of Analysis is a document issued by our independent testing laboratory confirming the analytical results for a specific batch. It includes purity percentage, molecular weight confirmation, and other relevant analytical data. COAs are available for every batch via our lab results page.',
      },
      {
        q: 'How are compounds supplied?',
        a: 'All peptides are supplied as lyophilised (freeze-dried) powder in clearly labelled vials. Each vial includes the compound name, batch number, quantity, and storage instructions.',
      },
      {
        q: 'What is the shelf life of your compounds?',
        a: 'Lyophilised peptides stored at -20°C typically remain stable for 24+ months. Upon reconstitution, the solution should be used within the timeframe specified in the product documentation. We recommend reviewing the COA for specific stability data.',
      },
    ],
  },
  {
    category: 'Ordering & Payment',
    faqs: [
      {
        q: 'Who can order from Aceso Peptides?',
        a: 'Our compounds are sold exclusively to qualified researchers, academics, and laboratory professionals aged 18 or over. By placing an order you confirm you meet these criteria and that you will use all compounds for legitimate research purposes only.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept all major credit and debit cards (Visa, Mastercard, American Express) via our secure Stripe payment processor. All transactions are in GBP (£) and fully encrypted.',
      },
      {
        q: 'Can I get a VAT invoice?',
        a: 'Yes. A VAT invoice is automatically included with your order confirmation email. If you require a separate VAT invoice, contact orders@acesopeptides.co.uk with your order reference.',
      },
      {
        q: 'Do you offer bulk or institutional pricing?',
        a: 'Yes, we work with universities, research institutions, and commercial laboratories on bulk orders. Contact orders@acesopeptides.co.uk with your requirements and we will provide a custom quote.',
      },
      {
        q: 'Can I use a discount code?',
        a: 'Yes. Enter your discount code in the cart before proceeding to checkout. Codes are case-insensitive and will be validated against our database. Contact us if you believe your code should work but is not being accepted.',
      },
    ],
  },
  {
    category: 'Shipping & Delivery',
    faqs: [
      {
        q: 'Where do you ship?',
        a: 'We currently ship within the UK only (mainland England, Scotland, Wales, and Northern Ireland). We do not currently ship internationally. We are unable to ship to PO boxes.',
      },
      {
        q: 'How are orders packaged?',
        a: 'All orders are shipped in discreet, plain outer packaging with no indication of the contents. Peptide vials are appropriately insulated with temperature-stable packing materials.',
      },
      {
        q: 'How long does delivery take?',
        a: 'Orders placed before 2pm on business days are typically dispatched same day. Standard tracked delivery (Royal Mail Tracked 48) takes 2-3 business days. Express (Tracked 24) takes 1-2 days. Next day DPD is available for orders before 2pm.',
      },
      {
        q: 'How can I track my order?',
        a: 'A tracking number is provided in your dispatch confirmation email. You can track via the Royal Mail or DPD website directly.',
      },
      {
        q: 'What happens if my order is damaged in transit?',
        a: 'If your order arrives damaged, contact us within 48 hours with photographs of the packaging and contents. We will arrange a replacement or refund as appropriate.',
      },
    ],
  },
  {
    category: 'Legal & Compliance',
    faqs: [
      {
        q: 'Are your compounds legal in the UK?',
        a: 'Yes. Peptide research compounds are legal in the UK when sold for legitimate research purposes. They are not controlled substances under the Misuse of Drugs Act 1971 or the Psychoactive Substances Act 2016. However, they must not be used for human consumption.',
      },
      {
        q: 'Can I use these compounds on myself or others?',
        a: 'Absolutely not. All compounds are for in-vitro research and laboratory use only. They are not licensed as medicines, are not approved for human use, and must not be administered to humans or animals. Any such use is entirely at the individual\'s own legal risk and is a breach of our terms of service.',
      },
      {
        q: 'Do you make health claims about your products?',
        a: 'No. Aceso Peptides makes no claims about the health benefits, therapeutic properties, or efficacy of any compound for any condition. All information provided is for research context only.',
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10 border-b border-border pb-6">
        <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">FAQ</div>
        <h1 className="font-sans font-bold text-3xl text-primary tracking-tight mb-2">
          Frequently Asked Questions
        </h1>
        <p className="text-primary/60 text-sm">
          Can't find your answer?{' '}
          <Link href="/contact" className="text-accent hover:underline">
            Contact us directly
          </Link>.
        </p>
      </div>

      {/* FAQ sections */}
      <div className="space-y-12">
        {faqCategories.map(section => (
          <div key={section.category}>
            <h2 className="font-mono text-xs text-accent uppercase tracking-widest mb-4 pb-2 border-b border-border">
              {section.category}
            </h2>
            <div className="space-y-0 divide-y divide-border border border-border">
              {section.faqs.map((faq, i) => (
                <details key={i} className="group">
                  <summary className="flex items-center justify-between p-5 cursor-pointer list-none hover:bg-bg transition-colors">
                    <span className="font-sans font-medium text-primary text-sm pr-4">{faq.q}</span>
                    <svg className="w-4 h-4 text-primary/40 flex-shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-5 pb-5 border-t border-border bg-bg">
                    <p className="text-sm text-primary/70 leading-relaxed pt-4">{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Contact CTA */}
      <div className="mt-12 bg-surface border border-border p-6 text-center">
        <h3 className="font-sans font-bold text-lg text-primary mb-2">Still have questions?</h3>
        <p className="text-sm text-primary/60 mb-4">
          Our team is available Monday–Friday, 9am–5pm GMT.
        </p>
        <Link
          href="/contact"
          className="bg-primary text-white px-6 py-3 text-sm font-semibold hover:bg-primary/90 transition-colors inline-block"
        >
          Get in Touch
        </Link>
      </div>
    </div>
  )
}
