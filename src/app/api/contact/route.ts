import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json()

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
    }

    await resend.emails.send({
      from: 'website@acesopeptides.co.uk',
      to: 'orders@acesopeptides.co.uk',
      reply_to: email,
      subject: `[Website Enquiry] ${subject} — from ${name}`,
      html: `
        <div style="font-family: 'Space Grotesk', Arial, sans-serif; max-width: 600px; color: #0D1117;">
          <div style="background: #0D1117; padding: 20px;">
            <h1 style="color: #1B8F6E; font-size: 14px; font-family: monospace; margin: 0;">NEW WEBSITE ENQUIRY</h1>
          </div>
          <div style="padding: 24px; border: 1px solid #E5E2DB;">
            <table style="width: 100%; font-size: 13px;">
              <tr><td style="color: #6B7280; padding: 6px 0; width: 120px; font-family: monospace;">FROM:</td><td>${name}</td></tr>
              <tr><td style="color: #6B7280; padding: 6px 0; font-family: monospace;">EMAIL:</td><td><a href="mailto:${email}">${email}</a></td></tr>
              <tr><td style="color: #6B7280; padding: 6px 0; font-family: monospace;">SUBJECT:</td><td>${subject}</td></tr>
            </table>
            <hr style="border: 1px solid #E5E2DB; margin: 16px 0;">
            <p style="white-space: pre-wrap; font-size: 13px; line-height: 1.6;">${message.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</p>
          </div>
          <div style="padding: 12px 24px; background: #F2F0EB; font-family: monospace; font-size: 11px; color: #9CA3AF;">
            Aceso Peptides — orders@acesopeptides.co.uk
          </div>
        </div>
      `,
    })

    // Confirmation to sender
    await resend.emails.send({
      from: 'orders@acesopeptides.co.uk',
      to: email,
      subject: `Enquiry Received — Aceso Peptides`,
      html: `
        <div style="font-family: 'Space Grotesk', Arial, sans-serif; max-width: 600px; color: #0D1117;">
          <div style="background: #0D1117; padding: 20px;">
            <div style="color: #ffffff; font-size: 20px; font-weight: 700;">ACESO<sup style="color: #1B8F6E;">●</sup></div>
            <div style="color: #1B8F6E; font-family: monospace; font-size: 11px; margin-top: 2px;">PEPTIDES / UK</div>
          </div>
          <div style="padding: 24px; border: 1px solid #E5E2DB;">
            <p>Dear ${name},</p>
            <p>Thank you for contacting Aceso Peptides. We have received your enquiry regarding <strong>${subject}</strong> and will respond within one business day.</p>
            <p>For urgent matters, contact us directly at orders@acesopeptides.co.uk.</p>
          </div>
          <div style="padding: 12px 24px; background: #F2F0EB; font-family: monospace; font-size: 10px; color: #9CA3AF; text-align: center;">
            FOR RESEARCH PURPOSES ONLY — NOT FOR HUMAN CONSUMPTION
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (err: any) {
    console.error('Contact form error:', err)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
