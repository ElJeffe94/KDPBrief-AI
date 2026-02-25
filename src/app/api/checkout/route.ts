import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { CartItem, SHIPPING_OPTIONS } from '@/lib/types'

export async function POST(req: NextRequest) {
  try {
    const { items, shippingOptionId, couponCode } = await req.json()

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'No items in cart' }, { status: 400 })
    }

    const shippingOption = SHIPPING_OPTIONS.find(s => s.id === shippingOptionId)
      || SHIPPING_OPTIONS[0]

    // Build line items
    const lineItems = items.map((item: CartItem) => ({
      price_data: {
        currency: 'gbp',
        product_data: {
          name: `${item.productName} — ${item.variantName}`,
          description: `SKU: ${item.sku} | For research purposes only`,
          metadata: {
            variantId: item.variantId,
            productId: item.productId,
            sku: item.sku,
          },
        },
        unit_amount: item.price,
      },
      quantity: item.quantity,
    }))

    // Optional discount
    let discounts: any[] = []
    if (couponCode) {
      try {
        const promotionCodes = await stripe.promotionCodes.list({
          code: couponCode,
          active: true,
          limit: 1,
        })
        if (promotionCodes.data.length > 0) {
          discounts = [{ promotion_code: promotionCodes.data[0].id }]
        }
      } catch {
        // Coupon validation failed, proceed without discount
      }
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://acesopeptides.co.uk'

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      currency: 'gbp',
      shipping_address_collection: {
        allowed_countries: ['GB'],
      },
      shipping_options: [
        {
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: {
              amount: shippingOption.price,
              currency: 'gbp',
            },
            display_name: shippingOption.name,
            delivery_estimate: {
              minimum: { unit: 'business_day', value: 1 },
              maximum: { unit: 'business_day', value: 3 },
            },
          },
        },
      ],
      ...(discounts.length > 0 ? { discounts } : {}),
      success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/checkout`,
      metadata: {
        cartItems: JSON.stringify(items.map((i: CartItem) => ({
          variantId: i.variantId,
          sku: i.sku,
          quantity: i.quantity,
        }))),
      },
      custom_text: {
        submit: {
          message: 'For research purposes only. Not for human consumption.',
        },
      },
    })

    return NextResponse.json({ url: session.url })
  } catch (err: any) {
    console.error('Checkout error:', err)
    return NextResponse.json(
      { error: err.message || 'Checkout session creation failed' },
      { status: 500 }
    )
  }
}
