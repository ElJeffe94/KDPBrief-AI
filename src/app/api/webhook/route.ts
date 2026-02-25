import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { createServerClient } from '@/lib/supabase'
import { sendOrderConfirmation } from '@/lib/email'
import Stripe from 'stripe'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = req.headers.get('stripe-signature')!
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
  } catch (err: any) {
    console.error('Webhook signature verification failed:', err.message)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const supabaseClient = createServerClient()

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session

        // Parse cart items from metadata
        let cartItems: any[] = []
        try {
          cartItems = JSON.parse(session.metadata?.cartItems || '[]')
        } catch {}

        const shippingAddress = session.shipping_details?.address
        const customerEmail = session.customer_details?.email || ''
        const customerName = session.customer_details?.name || ''

        // Create order in Supabase
        const { data: order, error: orderError } = await supabaseClient
          .from('orders')
          .insert({
            guest_email: customerEmail,
            status: 'processing',
            stripe_session_id: session.id,
            stripe_payment_intent_id: session.payment_intent,
            subtotal: session.amount_subtotal || 0,
            shipping: session.shipping_cost?.amount_total || 0,
            discount: session.total_details?.amount_discount || 0,
            total: session.amount_total || 0,
            currency: session.currency?.toUpperCase() || 'GBP',
            shipping_name: customerName,
            shipping_address_line1: shippingAddress?.line1 || '',
            shipping_address_line2: shippingAddress?.line2 || null,
            shipping_city: shippingAddress?.city || '',
            shipping_county: shippingAddress?.state || null,
            shipping_postcode: shippingAddress?.postal_code || '',
            shipping_country: shippingAddress?.country || 'GB',
          })
          .select()
          .single()

        if (orderError) {
          console.error('Failed to create order:', orderError)
          break
        }

        // Create order items and update inventory
        for (const item of cartItems) {
          // Get variant details
          const { data: variant } = await supabaseClient
            .from('variants')
            .select('*, product:products(name)')
            .eq('id', item.variantId)
            .single()

          if (variant) {
            await supabaseClient.from('order_items').insert({
              order_id: order.id,
              variant_id: item.variantId,
              product_name: variant.product?.name || 'Unknown',
              variant_name: variant.name,
              sku: variant.sku,
              quantity: item.quantity,
              unit_price: variant.price,
              total_price: variant.price * item.quantity,
            })

            // Decrement stock
            await supabaseClient
              .from('variants')
              .update({ stock_quantity: Math.max(0, variant.stock_quantity - item.quantity) })
              .eq('id', item.variantId)
          }
        }

        // Send confirmation email
        if (customerEmail) {
          try {
            const { data: fullOrder } = await supabaseClient
              .from('orders')
              .select('*, order_items(*)')
              .eq('id', order.id)
              .single()

            if (fullOrder) {
              await sendOrderConfirmation(fullOrder, customerEmail)
            }
          } catch (emailErr) {
            console.error('Failed to send confirmation email:', emailErr)
          }
        }

        break
      }

      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object as Stripe.PaymentIntent
        await supabaseClient
          .from('orders')
          .update({ status: 'cancelled' })
          .eq('stripe_payment_intent_id', paymentIntent.id)
        break
      }
    }

    return NextResponse.json({ received: true })
  } catch (err: any) {
    console.error('Webhook handler error:', err)
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 500 })
  }
}
