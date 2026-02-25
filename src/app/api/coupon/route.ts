import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    const { code, subtotal } = await req.json()

    if (!code) {
      return NextResponse.json({ error: 'No coupon code provided' }, { status: 400 })
    }

    const supabase = createServerClient()

    const { data: coupon, error } = await supabase
      .from('coupons')
      .select('*')
      .eq('code', code.toUpperCase().trim())
      .eq('active', true)
      .single()

    if (error || !coupon) {
      return NextResponse.json({ error: 'Invalid or expired coupon code' }, { status: 400 })
    }

    // Check expiry
    if (coupon.expires_at && new Date(coupon.expires_at) < new Date()) {
      return NextResponse.json({ error: 'This coupon has expired' }, { status: 400 })
    }

    // Check max uses
    if (coupon.max_uses !== null && coupon.used_count >= coupon.max_uses) {
      return NextResponse.json({ error: 'This coupon has reached its usage limit' }, { status: 400 })
    }

    // Check minimum order
    if (coupon.min_order_amount && subtotal < coupon.min_order_amount) {
      return NextResponse.json({
        error: `Minimum order of £${(coupon.min_order_amount / 100).toFixed(2)} required for this code`,
      }, { status: 400 })
    }

    // Calculate discount in pence
    let discount = 0
    if (coupon.discount_type === 'percentage') {
      discount = Math.round(subtotal * (coupon.discount_value / 100))
    } else {
      discount = coupon.discount_value // already in pence
    }

    return NextResponse.json({
      discount,
      code: coupon.code,
      type: coupon.discount_type,
      value: coupon.discount_value,
    })
  } catch (err: any) {
    console.error('Coupon validation error:', err)
    return NextResponse.json({ error: 'Coupon validation failed' }, { status: 500 })
  }
}
