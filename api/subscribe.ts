import { Resend } from 'resend'

import {
  GENERIC_ERROR,
  isEmailAddress,
  isExistingContact,
  NOTIFY_ADDRESS,
  redact,
  type SubscribeResult,
} from '../app/lib/newsletter'

function json(body: SubscribeResult, status = 200) {
  return Response.json(body, { status, headers: { 'cache-control': 'no-store' } })
}

function failure(cause: string, apiKey?: string) {
  console.error('Newsletter signup failed:', redact(cause, apiKey))
  return json({ ok: false, error: GENERIC_ERROR }, 500)
}

/** Vercel Function: POST /api/subscribe with form data `email`. Adds a Resend contact and notifies the inbox. */
export async function POST(request: Request) {
  let form = await request.formData().catch(() => null)
  let email = String(form?.get('email') ?? '').trim()
  if (!isEmailAddress(email)) {
    return json({ ok: false, error: 'Enter a valid email address.' }, 400)
  }

  let apiKey = process.env.RESEND_API_KEY
  let from = process.env.RESEND_FROM?.trim()
  if (!apiKey) return failure('RESEND_API_KEY is not set.')
  if (!from) return failure('RESEND_FROM is not set.')

  let resend = new Resend(apiKey)
  try {
    let created = await resend.contacts.create({ email, unsubscribed: false })
    if (created.error && !isExistingContact(created.error)) {
      return failure(created.error.message, apiKey)
    }
    let sent = await resend.emails.send({
      from,
      to: NOTIFY_ADDRESS,
      subject: 'New newsletter subscriber',
      text: `${email} joined the newsletter.`,
    })
    if (sent.error) return failure(sent.error.message, apiKey)
  } catch (error) {
    return failure(error instanceof Error ? error.message : 'Newsletter signup failed.', apiKey)
  }

  return json({ ok: true })
}
