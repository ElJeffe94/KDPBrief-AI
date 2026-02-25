'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { penceToDisplay } from '@/lib/stripe'

export default function AccountPage() {
  const [user, setUser] = useState<any>(null)
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      if (session?.user) fetchOrders(session.user.id)
      else setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) fetchOrders(session.user.id)
    })

    return () => subscription.unsubscribe()
  }, [])

  const fetchOrders = async (userId: string) => {
    try {
      const { data } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
      setOrders(data || [])
    } catch {
      setOrders([])
    } finally {
      setLoading(false)
    }
  }

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError('')
    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({ email, password })
        if (error) setAuthError(error.message)
        else setAuthError('Check your email to confirm your account.')
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) setAuthError(error.message)
      }
    } catch {
      setAuthError('Authentication failed. Please try again.')
    }
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    setOrders([])
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <div className="font-mono text-xs text-primary/40">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="font-mono text-xs text-accent uppercase tracking-widest mb-2">Account</div>
        <h1 className="font-sans font-bold text-2xl text-primary tracking-tight mb-6">
          {isSignUp ? 'Create Account' : 'Sign In'}
        </h1>

        <form onSubmit={handleAuth} className="bg-surface border border-border p-6 space-y-4">
          <div>
            <label className="font-mono text-xs text-primary/50 uppercase tracking-widest block mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full border border-border px-3 py-2 text-sm text-primary bg-bg placeholder:text-primary/30 focus:border-accent outline-none"
              placeholder="researcher@lab.ac.uk"
            />
          </div>
          <div>
            <label className="font-mono text-xs text-primary/50 uppercase tracking-widest block mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="w-full border border-border px-3 py-2 text-sm text-primary bg-bg placeholder:text-primary/30 focus:border-accent outline-none"
              placeholder="••••••••"
            />
          </div>

          {authError && (
            <p className={`font-mono text-xs ${authError.includes('Check your') ? 'text-accent' : 'text-red-500'}`}>
              {authError}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-primary text-white py-3 text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            {isSignUp ? 'Create Account' : 'Sign In'}
          </button>

          <button
            type="button"
            onClick={() => { setIsSignUp(!isSignUp); setAuthError('') }}
            className="w-full text-xs text-primary/50 hover:text-accent transition-colors"
          >
            {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Register"}
          </button>
        </form>

        <p className="text-xs text-primary/40 mt-4 text-center leading-relaxed">
          Account required to view order history. Guest checkout is also available.
          By registering you confirm you are a qualified researcher aged 18+.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="font-mono text-xs text-accent uppercase tracking-widest mb-1">Account</div>
          <h1 className="font-sans font-bold text-2xl text-primary tracking-tight">
            My Account
          </h1>
          <p className="font-mono text-xs text-primary/40 mt-1">{user.email}</p>
        </div>
        <button
          onClick={handleSignOut}
          className="border border-border text-primary/70 px-4 py-2 text-xs font-medium hover:border-primary hover:text-primary transition-colors"
        >
          Sign Out
        </button>
      </div>

      {/* Order history */}
      <div>
        <h2 className="font-mono text-xs text-primary/50 uppercase tracking-widest mb-4">
          Order History
        </h2>

        {orders.length === 0 ? (
          <div className="bg-surface border border-border p-8 text-center">
            <div className="font-mono text-xs text-primary/40 mb-2">No orders yet</div>
            <p className="text-sm text-primary/60 mb-4">
              You haven't placed any orders yet.
            </p>
            <Link
              href="/products"
              className="bg-primary text-white px-5 py-2 text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Browse Compounds
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="bg-surface border border-border p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-mono text-xs text-primary/40 mb-0.5">ORDER REFERENCE</p>
                    <p className="font-mono text-sm font-semibold text-primary">
                      #{order.id.slice(0, 8).toUpperCase()}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`font-mono text-xs px-2 py-1 ${
                      order.status === 'delivered' ? 'bg-accent-light text-accent' :
                      order.status === 'shipped' ? 'bg-blue-50 text-blue-600' :
                      order.status === 'cancelled' ? 'bg-red-50 text-red-600' :
                      'bg-bg text-primary/60'
                    }`}>
                      {order.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm border-t border-border pt-3">
                  <div>
                    <p className="font-mono text-xs text-primary/40">Date</p>
                    <p className="text-primary text-xs">
                      {new Date(order.created_at).toLocaleDateString('en-GB')}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-primary/40">Items</p>
                    <p className="text-primary text-xs">{order.order_items?.length || 0} item(s)</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-primary/40">Total</p>
                    <p className="font-mono text-primary text-xs font-semibold">
                      {penceToDisplay(order.total)}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-primary/40">Shipping</p>
                    <p className="text-primary text-xs">{order.shipping_city}, {order.shipping_postcode}</p>
                  </div>
                </div>

                {order.order_items && order.order_items.length > 0 && (
                  <div className="mt-3 border-t border-border pt-3 space-y-1">
                    {order.order_items.map((item: any) => (
                      <div key={item.id} className="flex justify-between text-xs">
                        <span className="text-primary/70">{item.product_name} — {item.variant_name} × {item.quantity}</span>
                        <span className="font-mono text-primary">{penceToDisplay(item.total_price)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
