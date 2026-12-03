/*
  Input rules shared by the forms and the Worker, so the browser and the
  server agree on what counts as valid.
*/
import { CONTACT_PAGE } from '../content'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export const isEmail = (v: unknown) => EMAIL.test(str(v))

export function validateContact(body: Record<string, unknown>): FieldErrors {
  const e: FieldErrors = {}
  if (str(body.name).length < 2) e.name = 'Tell us your name.'
  if (!isEmail(body.email)) e.email = 'Enter a valid email address.'
  if (!CONTACT_PAGE.topics.includes(String(body.topic))) e.topic = 'Choose a topic.'
  const message = str(body.message)
  if (message.length < 10) e.message = 'Write at least 10 characters.'
  else if (message.length > 2000) e.message = 'Keep it under 2,000 characters.'
  return e
}
