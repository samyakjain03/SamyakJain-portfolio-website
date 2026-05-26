import { NextResponse } from 'next/server'
import { Resend } from 'resend'

export async function POST(request: Request) {
  // Moved INSIDE the function so Vercel doesn't trip over it during the build!
  const resend = new Resend(process.env.RESEND_API_KEY)

  try {
    const body = await request.json()
    const { name, email, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const data = await resend.emails.send({
      from: 'Portfolio System <onboarding@resend.dev>',
      to: ['samyakj3006@gmail.com'], 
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
