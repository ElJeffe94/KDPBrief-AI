'use client'

import { useState } from 'react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', subject: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 border-b border-border pb-6">
        <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">Contact</div>
        <h1 className="font-sans font-bold text-3xl text-primary tracking-tight">Get in Touch</h1>
        <p className="text-primary/60 text-sm mt-2 max-w-lg">
          For general enquiries, bulk order quotes, or technical questions about our compounds.
          We typically respond within one business day.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Contact info */}
        <div className="space-y-6">
          <div className="bg-surface border border-border p-5">
            <h2 className="font-mono text-xs text-primary/50 uppercase tracking-widest mb-4">
              Contact Details
            </h2>
            <div className="space-y-4">
              <div>
                <p className="font-mono text-xs text-primary/40 mb-1">EMAIL</p>
                <a href="mailto:orders@acesopeptides.co.uk" className="text-sm text-accent hover:underline break-all">
                  orders@acesopeptides.co.uk
                </a>
              </div>
              <div>
                <p className="font-mono text-xs text-primary/40 mb-1">HOURS</p>
                <p className="text-sm text-primary/70">Mon–Fri, 9am–5pm GMT</p>
              </div>
              <div>
                <p className="font-mono text-xs text-primary/40 mb-1">RESPONSE TIME</p>
                <p className="text-sm text-primary/70">Within 1 business day</p>
              </div>
              <div>
                <p className="font-mono text-xs text-primary/40 mb-1">ADDRESS</p>
                <p className="text-sm text-primary/70">UK (full address pending registration)</p>
              </div>
            </div>
          </div>

          <div className="bg-accent-light border border-accent/20 p-4">
            <p className="font-mono text-xs text-accent font-semibold uppercase tracking-wide mb-1">
              Bulk Orders
            </p>
            <p className="text-xs text-primary/70 leading-relaxed">
              For institutional and bulk orders, please include your institution name,
              required compounds, quantities, and intended research application in your message.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          {status === 'success' ? (
            <div className="bg-accent-light border border-accent/30 p-8 text-center">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center mx-auto mb-3">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-bold text-primary mb-2">Message Sent</h3>
              <p className="text-sm text-primary/70">
                Thank you for your enquiry. We will respond within one business day.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="mt-4 text-sm text-accent hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-surface border border-border p-6 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-mono text-xs text-primary/50 uppercase tracking-widest block mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-border px-3 py-2.5 text-sm text-primary bg-bg placeholder:text-primary/30 focus:border-accent outline-none"
                    placeholder="Dr. Jane Smith"
                  />
                </div>
                <div>
                  <label className="font-mono text-xs text-primary/50 uppercase tracking-widest block mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-border px-3 py-2.5 text-sm text-primary bg-bg placeholder:text-primary/30 focus:border-accent outline-none"
                    placeholder="researcher@institution.ac.uk"
                  />
                </div>
              </div>
              <div>
                <label className="font-mono text-xs text-primary/50 uppercase tracking-widest block mb-2">
                  Subject *
                </label>
                <select
                  required
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                  className="w-full border border-border px-3 py-2.5 text-sm text-primary bg-bg focus:border-accent outline-none"
                >
                  <option value="">Select a topic</option>
                  <option value="General Enquiry">General Enquiry</option>
                  <option value="Bulk Order Quote">Bulk Order Quote</option>
                  <option value="Order Issue">Order Issue</option>
                  <option value="COA / Lab Results">COA / Lab Results Request</option>
                  <option value="Technical Question">Technical Question</option>
                  <option value="Returns / Refund">Returns / Refund</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="font-mono text-xs text-primary/50 uppercase tracking-widest block mb-2">
                  Message *
                </label>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-border px-3 py-2.5 text-sm text-primary bg-bg placeholder:text-primary/30 focus:border-accent outline-none resize-none"
                  placeholder="Please describe your enquiry in detail..."
                />
              </div>

              {status === 'error' && (
                <p className="font-mono text-xs text-red-500">
                  Failed to send message. Please try again or email us directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-primary text-white py-3 text-sm font-semibold hover:bg-primary/90 transition-colors disabled:opacity-60"
              >
                {status === 'loading' ? 'Sending...' : 'Send Message'}
              </button>

              <p className="text-xs text-primary/40">
                By submitting this form you confirm you are a qualified researcher and agree to our{' '}
                <a href="/legal/privacy" className="text-accent hover:underline">privacy policy</a>.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
