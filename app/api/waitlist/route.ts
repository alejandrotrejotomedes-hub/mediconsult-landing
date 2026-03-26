import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { nombre, especialidad, email, telefono } = body

    if (!nombre || !especialidad || !email) {
      return NextResponse.json({ error: 'Faltan campos requeridos' }, { status: 400 })
    }

    // Log to console for now — replace with Supabase insert when DB is ready
    console.log('[waitlist]', { nombre, especialidad, email, telefono, ts: new Date().toISOString() })

    // Notify via Resend if env var is set
    const RESEND_KEY = process.env.RESEND_API_KEY
    const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL

    if (RESEND_KEY && NOTIFY_EMAIL) {
      const { Resend } = await import('resend')
      const resend = new Resend(RESEND_KEY)

      await resend.emails.send({
        from: 'MediConsult <onboarding@resend.dev>',
        to: [NOTIFY_EMAIL],
        subject: `Nuevo lead: ${nombre} — ${especialidad}`,
        text: `Nuevo registro en lista de espera:\n\nNombre: ${nombre}\nEspecialidad: ${especialidad}\nEmail: ${email}\nTeléfono: ${telefono || 'N/A'}\n`,
      })
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[waitlist] error', err)
    return NextResponse.json({ error: 'Error interno' }, { status: 500 })
  }
}
