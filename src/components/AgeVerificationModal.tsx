'use client'

import { useState, useEffect } from 'react'

export default function AgeVerificationModal() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const verified = localStorage.getItem('aceso-age-verified')
    if (!verified) {
      setShow(true)
    }
  }, [])

  const handleVerify = () => {
    localStorage.setItem('aceso-age-verified', 'true')
    setShow(false)
  }

  const handleReject = () => {
    window.location.href = 'https://www.google.co.uk'
  }

  if (!show) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-primary/80 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative bg-surface border border-border max-w-md w-full p-8 shadow-2xl">
        {/* Logo */}
        <div className="text-center mb-6">
          <div className="font-sans font-bold text-2xl text-primary tracking-tight">
            ACESO<sup className="text-accent text-base">●</sup>
          </div>
          <div className="font-mono text-xs text-primary/50 tracking-widest uppercase mt-1">
            PEPTIDES / UK
          </div>
        </div>

        <div className="border-t border-border pt-6 mb-6">
          <h2 className="text-xl font-bold text-primary mb-3 text-center">Age Verification Required</h2>
          <p className="text-sm text-primary/70 text-center leading-relaxed mb-4">
            You must be 18 years or older to access this website. Aceso Peptides supplies
            research compounds exclusively to qualified researchers.
          </p>
          <div className="bg-accent-light border border-accent/20 p-3">
            <p className="font-mono text-xs text-accent text-center uppercase tracking-wide">
              For Research Purposes Only — Not for Human Consumption
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleVerify}
            className="w-full bg-primary text-white py-3 text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            I am 18 or older — Enter Site
          </button>
          <button
            onClick={handleReject}
            className="w-full border border-border text-primary/70 py-3 text-sm font-medium hover:bg-bg transition-colors"
          >
            I am under 18 — Exit
          </button>
        </div>

        <p className="text-xs text-primary/40 text-center mt-4">
          By entering you confirm you are a qualified researcher and accept our{' '}
          <a href="/legal/terms" className="underline hover:text-accent">terms of service</a>{' '}
          and{' '}
          <a href="/legal/disclaimer" className="underline hover:text-accent">disclaimer</a>.
        </p>
      </div>
    </div>
  )
}
