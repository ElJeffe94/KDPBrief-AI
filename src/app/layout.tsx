import type { Metadata } from 'next'
import './globals.css'
import AnnouncementBar from '@/components/AnnouncementBar'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import AgeVerificationModal from '@/components/AgeVerificationModal'
import CookieConsent from '@/components/CookieConsent'

export const metadata: Metadata = {
  title: {
    default: 'Aceso Peptides — Precision Research Compounds',
    template: '%s | Aceso Peptides',
  },
  description:
    'Premium research peptides supplied to UK researchers. HPLC-verified purity, third-party tested, COA included with every order. For research purposes only.',
  keywords: ['research peptides', 'BPC-157', 'TB-500', 'Sermorelin', 'GHRP', 'UK peptides', 'research compounds'],
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: 'https://acesopeptides.co.uk',
    siteName: 'Aceso Peptides',
    title: 'Aceso Peptides — Precision Research Compounds',
    description: 'Premium research peptides supplied to UK researchers.',
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL('https://acesopeptides.co.uk'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GB">
      <body className="min-h-screen flex flex-col bg-bg">
        <AgeVerificationModal />
        <CookieConsent />
        <AnnouncementBar />
        <Navigation />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
