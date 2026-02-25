import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <div className="font-mono text-xs text-primary/40 uppercase tracking-widest mb-3">
        ERROR_404
      </div>
      <h1 className="font-sans font-bold text-4xl text-primary tracking-tight mb-4">
        Page Not Found
      </h1>
      <p className="text-primary/60 mb-8">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/"
          className="bg-primary text-white px-6 py-3 text-sm font-semibold hover:bg-primary/90 transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/products"
          className="border border-primary text-primary px-6 py-3 text-sm font-semibold hover:bg-primary hover:text-white transition-colors"
        >
          Browse Products
        </Link>
      </div>
    </div>
  )
}
