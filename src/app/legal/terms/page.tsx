import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Aceso Peptides Terms of Service. Read our terms and conditions for purchasing research compounds.',
}

export default function TermsPage() {
  const lastUpdated = '25 February 2026'

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">Legal</div>
      <h1 className="font-sans font-bold text-3xl text-primary tracking-tight mb-2">Terms of Service</h1>
      <p className="font-mono text-xs text-primary/40 mb-8">Last updated: {lastUpdated}</p>

      <div className="prose max-w-none text-sm text-primary/80">
        <p>
          These Terms of Service ("Terms") govern your use of the Aceso Peptides website at
          acesopeptides.co.uk ("Website") and the purchase of products from Aceso Peptides UK Ltd
          ("Aceso Peptides", "we", "us", "our"). By accessing the Website or placing an order,
          you agree to be bound by these Terms.
        </p>

        <h2>1. Eligibility and Acceptance</h2>
        <p>
          By accessing this Website, you confirm that:
        </p>
        <ul>
          <li>You are at least 18 years of age.</li>
          <li>You are a qualified researcher, academic, or laboratory professional.</li>
          <li>You will use all products purchased exclusively for lawful in-vitro research purposes.</li>
          <li>You are not purchasing products for personal use, human consumption, or veterinary use.</li>
          <li>You accept these Terms in full without modification.</li>
        </ul>

        <h2>2. Research Use Only</h2>
        <p>
          <strong>All products sold by Aceso Peptides are strictly for research and scientific study
          purposes only.</strong> They are not intended for, and must not be used for:
        </p>
        <ul>
          <li>Human consumption in any form</li>
          <li>Veterinary use</li>
          <li>Food additive or supplement purposes</li>
          <li>Cosmetic application</li>
          <li>Any purpose other than legitimate scientific research</li>
        </ul>
        <p>
          Aceso Peptides accepts no liability whatsoever for any misuse of products. Any use other
          than for lawful research purposes is entirely at the buyer's own risk and legal responsibility.
        </p>

        <h2>3. Products and Descriptions</h2>
        <p>
          We make every effort to ensure product descriptions, purity data, and analytical information
          are accurate. Purity percentages are based on HPLC analysis of each batch. Minor variations
          between batches are possible and are disclosed in the Certificate of Analysis for each batch.
        </p>
        <p>
          We do not make any claims regarding the efficacy, safety, or health benefits of any compound
          for any application. All product information is provided for research context only.
        </p>

        <h2>4. Orders and Payment</h2>
        <p>
          All prices are in GBP (£) and include VAT where applicable. We reserve the right to
          withdraw any product from sale at any time. An order confirmation email constitutes
          acceptance of your order by us.
        </p>
        <p>
          Payment is processed securely via Stripe. We do not store your payment card details.
          We accept all major credit and debit cards.
        </p>
        <p>
          We reserve the right to refuse or cancel any order at our sole discretion, including
          orders where we have reason to believe the products will not be used for lawful research purposes.
        </p>

        <h2>5. Shipping and Delivery</h2>
        <p>
          We ship to UK addresses only. Delivery timeframes are estimates and not guaranteed.
          Risk of loss and title for products passes to you upon delivery. We are not responsible
          for delays caused by Royal Mail, DPD, or other carriers beyond our control.
        </p>

        <h2>6. Returns and Refunds</h2>
        <p>
          Due to the nature of research compounds, we cannot accept returns of products that have
          been opened or that appear to have been used. We will issue a full refund or replacement for:
        </p>
        <ul>
          <li>Products that arrive damaged or broken</li>
          <li>Products where the incorrect item was dispatched</li>
          <li>Products that are materially not as described</li>
        </ul>
        <p>
          Refund requests must be made within 14 days of receipt with supporting photographs.
          Contact orders@acesopeptides.co.uk.
        </p>

        <h2>7. Intellectual Property</h2>
        <p>
          All content on this Website including text, graphics, logos, and data is the property
          of Aceso Peptides UK Ltd or its content suppliers and is protected by UK copyright law.
          You may not reproduce, distribute, or create derivative works without prior written consent.
        </p>

        <h2>8. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by UK law, Aceso Peptides UK Ltd shall not be liable for:
        </p>
        <ul>
          <li>Any direct, indirect, incidental, special, or consequential damages</li>
          <li>Loss of data, profit, or business</li>
          <li>Any harm arising from misuse of products</li>
          <li>Any harm arising from reliance on Website content</li>
        </ul>
        <p>
          Our total liability to you for any claim shall not exceed the amount paid for the
          specific product(s) giving rise to the claim.
        </p>

        <h2>9. Governing Law</h2>
        <p>
          These Terms are governed by and construed in accordance with the laws of England and Wales.
          Any dispute arising shall be subject to the exclusive jurisdiction of the courts of England and Wales.
        </p>

        <h2>10. Changes to Terms</h2>
        <p>
          We reserve the right to update these Terms at any time. Continued use of the Website
          following any changes constitutes acceptance of the updated Terms.
          The date of last update is shown at the top of this page.
        </p>

        <h2>11. Contact</h2>
        <p>
          For any queries regarding these Terms, contact us at:{' '}
          <a href="mailto:orders@acesopeptides.co.uk">orders@acesopeptides.co.uk</a>
        </p>
      </div>
    </div>
  )
}
