import { NextResponse } from "next/server"

/**
 * Partnership enquiry endpoint.
 *
 * Validates the submission and logs it. To deliver enquiries by email,
 * connect a provider here (e.g. Resend, SendGrid or SMTP) using
 * ENQUIRY_TO_EMAIL and the provider's API key from environment variables.
 */

const TYPES = new Set(["brand", "landlord", "investor"])
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  // Honeypot — bots fill hidden fields. Pretend success.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true })
  }

  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim().slice(0, 2000) : "")
  const enquiry = {
    type: str("type"),
    name: str("name"),
    email: str("email"),
    phone: str("phone"),
    city: str("city"),
    message: str("message"),
    details: Object.fromEntries(
      ["brand", "format", "outlets", "locations", "propertyLocation", "propertyType", "area", "organisation", "interest"]
        .map((k) => [k, str(k)])
        .filter(([, v]) => v)
    ),
    receivedAt: new Date().toISOString(),
  }

  if (!TYPES.has(enquiry.type)) return NextResponse.json({ error: "Please choose an enquiry type." }, { status: 400 })
  if (!enquiry.name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 })
  if (!EMAIL.test(enquiry.email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 })
  if (enquiry.phone.replace(/\D/g, "").length < 7) return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 })

  // TODO: forward to the partnerships inbox / CRM.
  console.info("[enquiry]", JSON.stringify(enquiry))

  return NextResponse.json({ ok: true })
}
