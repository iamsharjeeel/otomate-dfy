import type { VercelRequest, VercelResponse } from '@vercel/node'

const MAX = {
  name: 120,
  agency: 160,
  email: 254,
  website: 300,
  need: 4000,
  clientCount: 40,
} as const

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= MAX.email
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' })
  }

  const body = (typeof req.body === 'object' && req.body !== null ? req.body : {}) as Record<string, unknown>

  if (asString(body.company)) {
    return res.status(200).json({ ok: true })
  }

  const name = asString(body.name)
  const agency = asString(body.agency)
  const email = asString(body.email).toLowerCase()
  const website = asString(body.website)
  const need = asString(body.need)
  const clientCount = asString(body.clientCount)
  const pageUrl = asString(body.pageUrl)

  if (!name || !agency || !email || !need) {
    return res.status(400).json({ ok: false, error: 'Name, agency, email, and what you need are required.' })
  }
  if (!isEmail(email)) {
    return res.status(400).json({ ok: false, error: 'Enter a valid email address.' })
  }
  if (
    name.length > MAX.name ||
    agency.length > MAX.agency ||
    website.length > MAX.website ||
    need.length > MAX.need ||
    clientCount.length > MAX.clientCount ||
    pageUrl.length > 500
  ) {
    return res.status(400).json({ ok: false, error: 'One or more fields are too long.' })
  }

  const apiKey = process.env.RESEND_API_KEY
  const notifyEmail = process.env.NOTIFY_EMAIL
  const fromEmail = process.env.FROM_EMAIL

  if (!apiKey || !notifyEmail || !fromEmail) {
    console.error('Missing RESEND_API_KEY, NOTIFY_EMAIL, or FROM_EMAIL')
    return res.status(500).json({ ok: false, error: 'Email is not configured.' })
  }

  const timestamp = new Date().toISOString()
  const text = [
    'New otomate DFY quote request',
    '',
    `Name: ${name}`,
    `Agency: ${agency}`,
    `Email: ${email}`,
    `Website: ${website || '—'}`,
    `Approx. client count: ${clientCount || '—'}`,
    '',
    'What they need done:',
    need,
    '',
    `Page URL: ${pageUrl || '—'}`,
    `Submitted at: ${timestamp}`,
  ].join('\n')

  const resendResponse = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [notifyEmail],
      reply_to: email,
      subject: `New otomate DFY quote request: ${agency}`,
      text,
    }),
  })

  if (!resendResponse.ok) {
    const detail = await resendResponse.text()
    console.error('Resend error', resendResponse.status, detail)
    return res.status(502).json({ ok: false, error: 'Could not send the quote email.' })
  }

  return res.status(200).json({ ok: true })
}
