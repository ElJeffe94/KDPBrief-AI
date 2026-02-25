import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-3">
              <span className="font-sans font-bold text-xl text-primary tracking-tight">
                ACESO<sup className="text-accent text-sm">●</sup>
              </span>
              <div className="font-mono text-[10px] text-primary/60 tracking-widest uppercase mt-0.5">
                PEPTIDES / UK
              </div>
            </div>
            <p className="text-xs text-primary/60 leading-relaxed">
              Precision research compounds supplied to verified researchers throughout the UK.
            </p>
            <p className="font-mono text-xs text-accent mt-3">
              VAT No: GB [PENDING]
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-mono text-xs text-primary/50 uppercase tracking-widest mb-4">Products</h3>
            <ul className="space-y-2">
              {[
                ['BPC-157', '/products/bpc-157'],
                ['TB-500', '/products/tb-500'],
                ['Sermorelin', '/products/sermorelin'],
                ['GHRP-6', '/products/ghrp-6'],
                ['GHRP-2', '/products/ghrp-2'],
                ['All Products', '/products'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-primary/70 hover:text-accent transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-mono text-xs text-primary/50 uppercase tracking-widest mb-4">Company</h3>
            <ul className="space-y-2">
              {[
                ['About Us', '/about'],
                ['Lab Results', '/lab-results'],
                ['FAQ', '/faq'],
                ['Contact', '/contact'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-primary/70 hover:text-accent transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Contact */}
          <div>
            <h3 className="font-mono text-xs text-primary/50 uppercase tracking-widest mb-4">Legal</h3>
            <ul className="space-y-2">
              {[
                ['Terms of Service', '/legal/terms'],
                ['Privacy Policy', '/legal/privacy'],
                ['Disclaimer', '/legal/disclaimer'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-primary/70 hover:text-accent transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h3 className="font-mono text-xs text-primary/50 uppercase tracking-widest mb-3">Contact</h3>
              <a href="mailto:orders@acesopeptides.co.uk" className="text-sm text-primary/70 hover:text-accent transition-colors block">
                orders@acesopeptides.co.uk
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8">
          {/* Legal disclaimer */}
          <div className="bg-accent-light border border-accent/20 p-4 mb-6">
            <p className="font-mono text-xs text-accent uppercase tracking-wide font-medium mb-1">
              Important Legal Notice
            </p>
            <p className="text-xs text-primary/70 leading-relaxed">
              All products sold by Aceso Peptides are strictly for laboratory research and scientific study purposes only.
              They are not intended for human or veterinary use, food additive use, or any other purpose.
              By purchasing from this site you confirm you are a qualified researcher, aged 18 or over,
              and that you will use all compounds in compliance with applicable laws and regulations.
              Aceso Peptides UK Ltd accepts no liability for misuse of any compounds.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-primary/50">
              © {new Date().getFullYear()} Aceso Peptides UK Ltd. All rights reserved. Registered in England & Wales.
            </p>
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs text-primary/40">Address: [UK Business Address Pending]</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
