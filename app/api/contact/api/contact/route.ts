import { NextResponse } from 'next/server'
import { Resend } from 'resend'

// Initializes the Resend client with your hidden secret key
const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    // Server-side validation
    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Sends the email to your actual inbox
    const data = await resend.emails.send({
      from: 'Portfolio System <onboarding@resend.dev>', // Resend's required default sender
      to: ['samyakj3006@gmail.com'], // ⚠️ REPLACE THIS WITH YOUR REAL EMAIL
      subject: `[SYS.PING] New Contact from ${name}`,
      html: `
        <div style="font-family: monospace; background-color: #0d1117; color: #58a6ff; padding: 20px; border-radius: 5px;">
          <h2 style="color: #f0f6fc;">> INCOMING_TRANSMISSION</h2>
          <p><strong>SENDER:</strong> ${name}</p>
          <p><strong>REPLY_TO:</strong> ${email}</p>
          <hr style="border-color: #30363d;" />
          <p style="color: #c9d1d9;">${message}</p>
        </div>
      `,
    })

    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to send transmission' }, { status: 500 })
  }
}
