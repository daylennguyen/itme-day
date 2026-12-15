export const NOTIFY_ADDRESS = 'daylen@itme.day'
export const GENERIC_ERROR = 'Sorry, something went wrong. Please try again later.'

export type SubscribeResult = { ok: true } | { ok: false; error: string }

export function isEmailAddress(value: string): boolean {
  if (value.length > 254) return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

/** Keeps API keys out of logs, even when an error message echoes one back. */
export function redact(message: string, apiKey?: string): string {
  let withoutKey = apiKey ? message.split(apiKey).join('[redacted]') : message
  return withoutKey.replace(/\bre_[A-Za-z0-9_-]{8,}\b/g, '[redacted]')
}

export function isExistingContact(error: { message: string; statusCode: number | null }): boolean {
  if (error.statusCode === 409) return true
  return /already exists/i.test(error.message)
}
