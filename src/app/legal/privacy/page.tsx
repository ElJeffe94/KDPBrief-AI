import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Aceso Peptides Privacy Policy — how we collect, use, and protect your personal data under UK GDPR.',
}

export default function PrivacyPage() {
  const lastUpdated = '25 February 2026'

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">Legal</div>
      <h1 className="font-sans font-bold text-3xl text-primary tracking-tight mb-2">Privacy Policy</h1>
      <p className="font-mono text-xs text-primary/40 mb-8">Last updated: {lastUpdated}</p>

      <div className="prose max-w-none text-sm text-primary/80">
        <p>
          This Privacy Policy explains how Aceso Peptides UK Ltd ("we", "us", "our") collects, uses,
          and protects personal data when you use acesopeptides.co.uk ("Website") or purchase our products.
          We are committed to complying with the UK General Data Protection Regulation (UK GDPR) and
          the Privacy and Electronic Communications Regulations (PECR).
        </p>

        <h2>1. Data Controller</h2>
        <p>
          Aceso Peptides UK Ltd is the data controller for personal data collected via this Website.
          Contact: orders@acesopeptides.co.uk
        </p>

        <h2>2. What Data We Collect</h2>
        <p><strong>When you place an order:</strong></p>
        <ul>
          <li>Name and email address</li>
          <li>Shipping address</li>
          <li>Payment information (processed by Stripe — we do not store card details)</li>
          <li>Order history</li>
        </ul>
        <p><strong>When you create an account:</strong></p>
        <ul>
          <li>Email address and encrypted password</li>
          <li>Account preferences and order history</li>
        </ul>
        <p><strong>When you use the Website:</strong></p>
        <ul>
          <li>IP address and browser information (if analytics cookies accepted)</li>
          <li>Pages visited and time on site (if analytics cookies accepted)</li>
          <li>Cookie preferences (stored in localStorage)</li>
        </ul>
        <p><strong>When you contact us:</strong></p>
        <ul>
          <li>Name, email, and message content</li>
        </ul>

        <h2>3. How We Use Your Data</h2>
        <p>We use your personal data to:</p>
        <ul>
          <li>Process and fulfil your orders (legal basis: contract performance)</li>
          <li>Send order confirmations and dispatch notifications (legal basis: contract performance)</li>
          <li>Manage your account (legal basis: contract performance)</li>
          <li>Respond to enquiries (legal basis: legitimate interest)</li>
          <li>Comply with legal obligations such as accounting and VAT records (legal basis: legal obligation)</li>
          <li>Improve our Website and services with your consent (analytics cookies)</li>
        </ul>
        <p>
          We do not use your data for automated decision-making or profiling.
          We do not sell your data to third parties.
        </p>

        <h2>4. Data Sharing</h2>
        <p>We share your data only where necessary:</p>
        <ul>
          <li><strong>Stripe</strong> — payment processing (UK/EU data processor)</li>
          <li><strong>Supabase</strong> — secure database hosting (EU-based)</li>
          <li><strong>Resend</strong> — transactional email delivery</li>
          <li><strong>Royal Mail / DPD</strong> — shipping and delivery (name and address only)</li>
          <li><strong>HMRC</strong> — VAT and tax compliance as required by law</li>
        </ul>
        <p>
          All third-party processors are required to process data in accordance with UK GDPR
          and under appropriate data processing agreements.
        </p>

        <h2>5. Cookies and Tracking</h2>
        <p>
          We use the following types of cookies:
        </p>
        <ul>
          <li><strong>Essential cookies:</strong> Required for the Website to function (cart, session, age verification). Cannot be disabled.</li>
          <li><strong>Analytics cookies:</strong> Used to understand how visitors use our Website. Only set with your consent.</li>
        </ul>
        <p>
          You can manage cookie preferences via the banner shown on first visit. To withdraw
          consent, clear your browser cookies and revisit the site.
        </p>

        <h2>6. Data Retention</h2>
        <p>
          We retain personal data for the following periods:
        </p>
        <ul>
          <li>Order data: 7 years (UK tax/accounting requirements)</li>
          <li>Account data: Until account deletion or 3 years of inactivity</li>
          <li>Contact enquiries: 2 years</li>
          <li>Analytics data: 26 months (if consented)</li>
        </ul>

        <h2>7. Your Rights Under UK GDPR</h2>
        <p>You have the right to:</p>
        <ul>
          <li><strong>Access</strong> — request a copy of the personal data we hold about you</li>
          <li><strong>Rectification</strong> — correct inaccurate or incomplete data</li>
          <li><strong>Erasure</strong> — request deletion of your data (subject to legal obligations)</li>
          <li><strong>Restriction</strong> — limit how we process your data</li>
          <li><strong>Portability</strong> — receive your data in a portable format</li>
          <li><strong>Object</strong> — object to processing based on legitimate interest</li>
          <li><strong>Withdraw consent</strong> — for any processing based on consent</li>
        </ul>
        <p>
          To exercise any of these rights, contact orders@acesopeptides.co.uk.
          We will respond within 30 days.
        </p>

        <h2>8. Data Security</h2>
        <p>
          We implement appropriate technical and organisational measures to protect your personal data,
          including SSL/TLS encryption for all data in transit, encrypted storage, and access controls.
          We do not store payment card data — all payments are handled directly by Stripe.
        </p>

        <h2>9. ICO Registration and Complaints</h2>
        <p>
          We are registered with the Information Commissioner's Office (ICO) as required under UK GDPR.
          If you believe your data protection rights have been infringed, you have the right to
          lodge a complaint with the ICO at{' '}
          <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer">ico.org.uk</a>{' '}
          or by telephone on 0303 123 1113.
        </p>

        <h2>10. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. The date of the most recent update
          is shown at the top of this page. Continued use of the Website constitutes acceptance
          of the updated policy.
        </p>

        <h2>11. Contact</h2>
        <p>
          Data protection queries: <a href="mailto:orders@acesopeptides.co.uk">orders@acesopeptides.co.uk</a>
        </p>
      </div>
    </div>
  )
}
