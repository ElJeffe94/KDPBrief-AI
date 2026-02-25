import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'Aceso Peptides product and research disclaimer. All compounds are for research purposes only.',
}

export default function DisclaimerPage() {
  const lastUpdated = '25 February 2026'

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">Legal</div>
      <h1 className="font-sans font-bold text-3xl text-primary tracking-tight mb-2">Disclaimer</h1>
      <p className="font-mono text-xs text-primary/40 mb-6">Last updated: {lastUpdated}</p>

      {/* Prominent notice */}
      <div className="bg-primary text-white p-6 mb-8">
        <p className="font-mono text-sm font-bold uppercase tracking-widest text-accent mb-2">
          IMPORTANT NOTICE
        </p>
        <p className="text-sm leading-relaxed">
          ALL PRODUCTS SOLD BY ACESO PEPTIDES ARE STRICTLY FOR IN-VITRO RESEARCH AND LABORATORY
          PURPOSES ONLY. THEY ARE NOT INTENDED FOR HUMAN CONSUMPTION, VETERINARY USE, OR ANY
          PURPOSE OTHER THAN LEGITIMATE SCIENTIFIC RESEARCH. BY PURCHASING FROM THIS WEBSITE
          YOU AGREE TO THIS DISCLAIMER IN FULL.
        </p>
      </div>

      <div className="prose max-w-none text-sm text-primary/80">
        <h2>Research Use Only Statement</h2>
        <p>
          Aceso Peptides UK Ltd supplies research-grade chemical compounds exclusively for use in
          laboratory research and scientific investigation. All products are sold with the explicit
          understanding that they are for <strong>research purposes only</strong> and are not intended for:
        </p>
        <ul>
          <li>Human consumption in any form or by any route of administration</li>
          <li>Veterinary or agricultural use</li>
          <li>Use as a food additive, dietary supplement, or cosmetic ingredient</li>
          <li>Any therapeutic, diagnostic, or prophylactic purpose</li>
          <li>Any application other than legitimate in-vitro scientific research</li>
        </ul>

        <h2>No Medical Claims</h2>
        <p>
          Aceso Peptides makes <strong>no claims whatsoever</strong> regarding the efficacy, safety,
          therapeutic properties, health benefits, or suitability of any compound for the prevention,
          treatment, diagnosis, or cure of any disease, condition, or health concern.
        </p>
        <p>
          Any scientific literature, research papers, or academic references provided on this Website
          or in product descriptions are included solely for informational purposes and to provide
          research context. Such information does not constitute medical advice, and Aceso Peptides
          expressly disclaims any implication that our products have been approved or are suitable
          for human use.
        </p>

        <h2>Buyer Responsibility</h2>
        <p>
          By purchasing any product from Aceso Peptides, the buyer:
        </p>
        <ul>
          <li>Confirms they are at least 18 years of age</li>
          <li>Confirms they are a qualified researcher, academic, or laboratory professional</li>
          <li>Takes full legal and moral responsibility for the safe, lawful, and ethical use of all purchased compounds</li>
          <li>Agrees to use all compounds in compliance with all applicable laws and regulations</li>
          <li>Acknowledges that Aceso Peptides UK Ltd accepts no liability for any misuse</li>
        </ul>

        <h2>Legal Status</h2>
        <p>
          The peptide compounds sold by Aceso Peptides are not controlled substances under the
          Misuse of Drugs Act 1971 or the Psychoactive Substances Act 2016. They are not licensed
          medicinal products and have not been approved by the Medicines and Healthcare products
          Regulatory Agency (MHRA) for human use.
        </p>
        <p>
          The buyer is solely responsible for ensuring that the purchase, possession, and use of
          any compound complies with all applicable laws in their jurisdiction.
        </p>

        <h2>Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by applicable law, Aceso Peptides UK Ltd shall not be
          liable for any direct, indirect, incidental, consequential, or special damages arising
          from the use or misuse of any product, including but not limited to bodily harm, injury,
          or death resulting from misuse of compounds purchased from this Website.
        </p>

        <h2>Product Information Accuracy</h2>
        <p>
          While we make every effort to ensure that product information, purity data, and
          analytical results are accurate and up to date, Aceso Peptides does not warrant that
          product descriptions are error-free. Analytical data is specific to the batch tested
          and may vary between batches within published tolerances.
        </p>

        <h2>Contact</h2>
        <p>
          For questions regarding this disclaimer, contact:{' '}
          <a href="mailto:orders@acesopeptides.co.uk">orders@acesopeptides.co.uk</a>
        </p>
      </div>
    </div>
  )
}
