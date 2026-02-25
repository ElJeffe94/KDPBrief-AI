import { Resend } from 'resend'
import { Order } from './types'
import { penceToDisplay } from './stripe'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendOrderConfirmation(order: Order, email: string): Promise<void> {
  const itemsHtml = order.order_items
    ?.map(item => `
      <tr>
        <td style="padding: 8px 0; font-family: 'Space Grotesk', sans-serif; color: #0D1117;">${item.product_name} — ${item.variant_name}</td>
        <td style="padding: 8px 0; font-family: 'IBM Plex Mono', monospace; color: #0D1117; text-align: center;">${item.quantity}</td>
        <td style="padding: 8px 0; font-family: 'IBM Plex Mono', monospace; color: #0D1117; text-align: right;">${penceToDisplay(item.total_price)}</td>
      </tr>
    `)
    .join('') || ''

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Order Confirmation — Aceso Peptides</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F2F0EB; font-family: 'Space Grotesk', Arial, sans-serif;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #E5E2DB;">

    <!-- Header -->
    <div style="background: #0D1117; padding: 24px 32px;">
      <div style="color: #ffffff; font-size: 22px; font-weight: 700; letter-spacing: -0.025em;">ACESO<sup style="color: #1B8F6E; font-size: 12px;">●</sup></div>
      <div style="color: #1B8F6E; font-family: 'IBM Plex Mono', monospace; font-size: 11px; letter-spacing: 0.05em; margin-top: 2px;">PEPTIDES / UK</div>
    </div>

    <!-- Announcement -->
    <div style="background: #0D1117; padding: 8px 32px; border-bottom: 1px solid #1B8F6E;">
      <p style="color: #1B8F6E; font-family: 'IBM Plex Mono', monospace; font-size: 11px; margin: 0; text-align: center;">FOR RESEARCH PURPOSES ONLY — NOT FOR HUMAN CONSUMPTION</p>
    </div>

    <!-- Body -->
    <div style="padding: 32px;">
      <h1 style="font-size: 24px; font-weight: 700; color: #0D1117; margin: 0 0 8px;">Order Confirmed</h1>
      <p style="color: #4B5563; margin: 0 0 24px;">Thank you for your order. We will process your research compounds as soon as possible.</p>

      <div style="background: #F2F0EB; border: 1px solid #E5E2DB; padding: 16px; margin-bottom: 24px;">
        <p style="font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: #6B7280; margin: 0 0 4px;">ORDER REFERENCE</p>
        <p style="font-family: 'IBM Plex Mono', monospace; font-size: 16px; font-weight: 600; color: #0D1117; margin: 0;">#${order.id.slice(0, 8).toUpperCase()}</p>
      </div>

      <!-- Order Items -->
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
        <thead>
          <tr style="border-bottom: 2px solid #E5E2DB;">
            <th style="text-align: left; padding: 8px 0; font-size: 12px; font-family: 'IBM Plex Mono', monospace; color: #6B7280; text-transform: uppercase;">Product</th>
            <th style="text-align: center; padding: 8px 0; font-size: 12px; font-family: 'IBM Plex Mono', monospace; color: #6B7280; text-transform: uppercase;">Qty</th>
            <th style="text-align: right; padding: 8px 0; font-size: 12px; font-family: 'IBM Plex Mono', monospace; color: #6B7280; text-transform: uppercase;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${itemsHtml}
        </tbody>
        <tfoot>
          <tr style="border-top: 1px solid #E5E2DB;">
            <td colspan="2" style="padding: 12px 0 4px; font-size: 13px; color: #6B7280;">Subtotal</td>
            <td style="padding: 12px 0 4px; text-align: right; font-family: 'IBM Plex Mono', monospace; color: #0D1117;">${penceToDisplay(order.subtotal)}</td>
          </tr>
          <tr>
            <td colspan="2" style="padding: 4px 0; font-size: 13px; color: #6B7280;">Shipping</td>
            <td style="padding: 4px 0; text-align: right; font-family: 'IBM Plex Mono', monospace; color: #0D1117;">${penceToDisplay(order.shipping)}</td>
          </tr>
          ${order.discount > 0 ? `
          <tr>
            <td colspan="2" style="padding: 4px 0; font-size: 13px; color: #1B8F6E;">Discount</td>
            <td style="padding: 4px 0; text-align: right; font-family: 'IBM Plex Mono', monospace; color: #1B8F6E;">-${penceToDisplay(order.discount)}</td>
          </tr>
          ` : ''}
          <tr style="border-top: 2px solid #0D1117;">
            <td colspan="2" style="padding: 12px 0 0; font-weight: 700; font-size: 16px; color: #0D1117;">Total</td>
            <td style="padding: 12px 0 0; text-align: right; font-weight: 700; font-family: 'IBM Plex Mono', monospace; font-size: 16px; color: #0D1117;">${penceToDisplay(order.total)}</td>
          </tr>
        </tfoot>
      </table>

      <!-- Shipping Address -->
      <div style="margin-bottom: 24px;">
        <p style="font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: #6B7280; text-transform: uppercase; margin: 0 0 8px;">Shipping To</p>
        <p style="color: #0D1117; margin: 0; line-height: 1.6;">
          ${order.shipping_name}<br>
          ${order.shipping_address_line1}<br>
          ${order.shipping_address_line2 ? order.shipping_address_line2 + '<br>' : ''}
          ${order.shipping_city}<br>
          ${order.shipping_postcode}
        </p>
      </div>

      <!-- COA Reminder -->
      <div style="background: #E8F5F0; border: 1px solid #1B8F6E; padding: 16px; margin-bottom: 24px;">
        <p style="font-family: 'IBM Plex Mono', monospace; font-size: 12px; color: #1B8F6E; font-weight: 600; margin: 0 0 4px;">CERTIFICATES OF ANALYSIS</p>
        <p style="font-size: 13px; color: #0D1117; margin: 0;">Certificates of Analysis for your compounds are available at <a href="https://acesopeptides.co.uk/lab-results" style="color: #1B8F6E;">acesopeptides.co.uk/lab-results</a></p>
      </div>
    </div>

    <!-- Legal Footer -->
    <div style="border-top: 1px solid #E5E2DB; padding: 24px 32px; background: #F2F0EB;">
      <p style="font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: #6B7280; text-align: center; margin: 0 0 8px; text-transform: uppercase;">For Research Purposes Only — Not for Human Consumption</p>
      <p style="font-size: 11px; color: #9CA3AF; text-align: center; margin: 0;">
        Aceso Peptides UK Ltd · orders@acesopeptides.co.uk<br>
        <a href="https://acesopeptides.co.uk/legal/terms" style="color: #9CA3AF;">Terms</a> ·
        <a href="https://acesopeptides.co.uk/legal/privacy" style="color: #9CA3AF;">Privacy</a> ·
        <a href="https://acesopeptides.co.uk/legal/disclaimer" style="color: #9CA3AF;">Disclaimer</a>
      </p>
    </div>
  </div>
</body>
</html>
  `

  await resend.emails.send({
    from: 'orders@acesopeptides.co.uk',
    to: email,
    subject: `Order Confirmed — #${order.id.slice(0, 8).toUpperCase()} | Aceso Peptides`,
    html,
  })
}
