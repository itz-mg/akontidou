/*
  Input rules shared by the forms and the Worker, so the browser and the
  server agree on what counts as valid.
*/
import { COURSES, LANGUAGES, LEVELS, PLACEMENT, TRIAL_PAGE, CONTACT_PAGE } from '../content'
import { isSlotOpen } from './slots'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export const isEmail = (v: unknown) => EMAIL.test(str(v))

export function validateEmailOnly(body: Record<string, unknown>): FieldErrors {
  return isEmail(body.email) ? {} : { email: 'Enter a valid email address.' }
}

export function validateSignIn(body: Record<string, unknown>): FieldErrors {
  const e: FieldErrors = {}
  if (str(body.name).length < 2) e.name = 'Tell us your name.'
  if (!isEmail(body.email)) e.email = 'Enter a valid email address.'
  return e
}

export function validateTrial(body: Record<string, unknown>): FieldErrors {
  const e: FieldErrors = {}
  if (!LANGUAGES.some((l) => l.id === body.language)) e.language = 'Choose a language.'
  if (!LEVELS.some((l) => l.id === body.level)) e.level = 'Choose a level.'
  if (body.format !== 'group' && body.format !== 'online') e.format = 'Choose Lisbon or online.'
  if (typeof body.date !== 'string' || typeof body.time !== 'string' || !isSlotOpen(body.date, body.time, new Date())) {
    e.slot = 'That time is no longer available. Pick another.'
  }
  if (str(body.name).length < 2) e.name = 'Tell us your name.'
  if (!isEmail(body.email)) e.email = 'Enter a valid email address.'
  const phone = str(body.phone)
  if (phone && !/^\+?[\d\s()-]{7,20}$/.test(phone)) e.phone = 'Enter a phone number, or leave it empty.'
  if (body.goal !== undefined && body.goal !== '' && !TRIAL_PAGE.goals.includes(String(body.goal))) e.goal = 'Choose one of the goals.'
  return e
}

export function validateEnrol(body: Record<string, unknown>): FieldErrors {
  const e: FieldErrors = {}
  const course = COURSES.find((c) => c.slug === body.course)
  if (!course) e.course = 'That course does not exist.'
  const session = course?.sessions.find((s) => s.id === body.session)
  if (course && !session) e.session = 'Choose a group.'
  else if (session && session.seatsLeft <= 0) e.session = 'That group is full. Choose another.'
  if (str(body.name).length < 2) e.name = 'Tell us your name.'
  if (!isEmail(body.email)) e.email = 'Enter a valid email address.'
  return e
}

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

export function validatePlacement(body: Record<string, unknown>): FieldErrors {
  const e: FieldErrors = {}
  if (!LANGUAGES.some((l) => l.id === body.language)) e.language = 'Choose a language.'
  const a = body.answers
  if (!Array.isArray(a) || a.length !== PLACEMENT.questions.length || !a.every((x) => x === 0 || x === 1 || x === 2)) {
    e.answers = `Answer all ${PLACEMENT.questions.length} statements.`
  }
  return e
}

/** Maps can-do answers (0 not yet, 1 with help, 2 comfortably) to a CEFR level. */
export function scorePlacement(answers: number[]) {
  const total = answers.reduce((s, x) => s + x, 0)
  const level = total <= 4 ? 'A1' : total <= 9 ? 'A2' : total <= 14 ? 'B1' : total <= 19 ? 'B2' : 'C1'
  return { level, score: total, max: answers.length * 2 } as const
}
