import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { Resend } from "resend"

const schema = z.object({
  email: z.string().email(),
})

const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT_MAX = 20
const RATE_LIMIT_WINDOW_MS = 60 * 1000

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return false
  }
  entry.count += 1
  return entry.count > RATE_LIMIT_MAX
}

export const runtime = "nodejs"

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown"
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 },
    )
  }

  let body
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }

  const parsed = schema.safeParse({ email: body.email })
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 })
  }

  if (
    !process.env.RESEND_API_KEY ||
    !process.env.NEWSLETTER_FROM_EMAIL ||
    !process.env.NEWSLETTER_TO_EMAIL
  ) {
    return NextResponse.json(
      {
        error:
          "Newsletter is not configured. Set RESEND_API_KEY, NEWSLETTER_FROM_EMAIL, and NEWSLETTER_TO_EMAIL in .env.local",
      },
      { status: 503 },
    )
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    await resend.emails.send({
      from: process.env.NEWSLETTER_FROM_EMAIL,
      to: [process.env.NEWSLETTER_TO_EMAIL],
      subject: `New newsletter subscriber: ${parsed.data.email}`,
      text: `Someone subscribed to the newsletter: ${parsed.data.email}`,
    })
  } catch (err) {
    console.error("Resend newsletter error:", err)
    return NextResponse.json(
      { error: "Failed to subscribe. Please try again later." },
      { status: 500 },
    )
  }

  return NextResponse.json({ ok: true })
}
