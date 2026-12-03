import { Hono } from 'hono'

import { COURSES } from '../content'
import {
  scorePlacement,
  validateContact,
  validateEmailOnly,
  validateEnrol,
  validatePlacement,
  validateSignIn,
  validateTrial,
  type FieldErrors,
} from '../shared/validation'

// The Worker in front of the static site. Every form posts here: each route
// checks its input and returns a reference. Nothing is stored server-side
// yet; the browser keeps bookings in localStorage. Connect these routes to
// your booking system, email provider or a D1 table to keep them.
type Env = {
  ASSETS: Fetcher
}

const app = new Hono<{ Bindings: Env }>()

const reference = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const invalid = (fieldErrors: FieldErrors) => Response.json({ error: 'Please check the highlighted fields.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'Send a JSON object.' }, { status: 400 })

app.get('/api/health', (c) => c.json({ ok: true }))

app.get('/api/courses', (c) => c.json({ courses: COURSES.map(({ slug, title, language, level, format, price, priceUnit }) => ({ slug, title, language, level, format, price, priceUnit })) }))

/** Free trial lesson: { language, level, format, date, time, name, email, phone?, goal?, reminder? } */
app.post('/api/trial', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateTrial(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, ref: reference('TR') }, 201)
})

/** Course enrolment: { course, session, name, email } */
app.post('/api/enrol', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateEnrol(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, ref: reference('EN') }, 201)
})

/** Placement test: { language, answers: (0|1|2)[] } → { level, score, max } */
app.post('/api/placement', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validatePlacement(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, ...scorePlacement(body.answers as number[]) })
})

/** Contact form: { name, email, topic, message } */
app.post('/api/contact', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateContact(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, ref: reference('MSG') }, 201)
})

/** Newsletter: { email } */
app.post('/api/subscribe', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateEmailOnly(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true })
})

/** Device sign-in for My lessons: { name, email }. Replace with Sign in with Freebuff for real accounts. */
app.post('/api/signin', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateSignIn(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, name: String(body.name).trim(), email: String(body.email).trim().toLowerCase() })
})

app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
