'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function CookieConsent() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('aceso-cookie-consent')
    if (!consent) {
      // Small delay so age modal can show first
      setTimeout(() => setShow(true), 500)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('aceso-cookie-consent', 'accepted')
    setShow(false)
  }

  const handleReject = () => {
    localStorage.setItem('aceso-cookie-consent', 'rejected')
    setShow(false)
  }

  if (!show) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className="max-w-4xl mx-auto bg-surface border border-border shadow-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="text-sm text-primary font-medium mb-1">Cookie Notice</p>
          <p className="text-xs text-primary/60 leading-relaxed">
            We use essential cookies to operate this website, and optional analytics cookies to improve your experience.
            Under UK GDPR/PECR, we require your consent for non-essential cookies.{' '}
            <Link href="/legal/privacy" className="text-accent underline hover:no-underline">
              Privacy Policy
            </Link>
          </p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={handleReject}
            className="border border-border text-primary px-4 py-2 text-xs font-medium hover:bg-bg transition-colors whitespace-nowrap"
          >
            Essential Only
          </button>
          <button
            onClick={handleAccept}
            className="bg-primary text-white px-4 py-2 text-xs font-medium hover:bg-primary/90 transition-colors whitespace-nowrap"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  )
}
