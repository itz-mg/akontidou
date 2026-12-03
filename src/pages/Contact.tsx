import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { FormError, Input, Select, Textarea } from '../components/Field'
import { Mark } from '../components/Mark'
import { PageIntro } from '../components/PageIntro'
import { PageShell } from '../components/PageShell'
import { CONTACT_PAGE, SITE } from '../content'
import { postJson } from '../lib/api'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateContact, type FieldErrors } from '../shared/validation'

export function Contact() {
  useDocumentTitle('Contact')
  const [params] = useSearchParams()
  const qTopic = params.get('topic') ?? ''
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState(CONTACT_PAGE.topics.includes(qTopic) ? qTopic : CONTACT_PAGE.topics[0])
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    const body = { name, email, topic, message }
    const local = validateContact(body)
    setErrors(local)
    setFormError('')
    if (Object.keys(local).length) return
    setLoading(true)
    const res = await postJson<{ ref: string }>('/api/contact', body)
    setLoading(false)
    if (!res.ok) {
      setErrors(res.fieldErrors ?? {})
      setFormError(res.error)
      return
    }
    setSent(res.data.ref)
  }

  return (
    <PageShell word={CONTACT_PAGE.word} wordMax={200}>
      <PageIntro title={CONTACT_PAGE.title} body={CONTACT_PAGE.body} />
      <div className="grid gap-10 px-5 pt-10 pb-16 sm:px-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <div>
          {sent ? (
            <div role="status" className="flex flex-col items-start gap-4 rounded-[var(--radius-card)] bg-sprout p-8">
              <CheckCircle2 className="size-8" aria-hidden />
              <h2 className="text-[26px] font-semibold tracking-[-0.03em] text-ink">{CONTACT_PAGE.successTitle}</h2>
              <p className="text-[16px] text-ink-2">
                {CONTACT_PAGE.successBody} Reference {sent}.
              </p>
              <Button
                variant="dark"
                onClick={() => {
                  setSent('')
                  setMessage('')
                }}
              >
                {CONTACT_PAGE.another}
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="flex flex-col gap-4">
              <h2 className="text-[22px] font-semibold tracking-[-0.025em] text-ink">Send a message</h2>
              {formError && <FormError>{formError}</FormError>}
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label={CONTACT_PAGE.name} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
                <Input label={CONTACT_PAGE.email} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
              </div>
              <Select label={CONTACT_PAGE.topic} value={topic} onChange={(e) => setTopic(e.target.value)} error={errors.topic}>
                {CONTACT_PAGE.topics.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </Select>
              <Textarea label={CONTACT_PAGE.message} value={message} onChange={(e) => setMessage(e.target.value)} error={errors.message} hint={`${message.trim().length} / 2,000`} maxLength={2000} />
              <div>
                <Button type="submit" size="lg" loading={loading}>
                  {loading ? CONTACT_PAGE.sending : CONTACT_PAGE.submit}
                </Button>
              </div>
            </form>
          )}
        </div>

        <aside aria-label="School details" className="flex flex-col gap-3">
          <div className="stage-dots relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)]">
            <MapArt />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <Info icon={<MapPin className="size-4.5" aria-hidden />} title={CONTACT_PAGE.visit} body={SITE.address} extra={CONTACT_PAGE.visitBody} />
            <Info icon={<Clock className="size-4.5" aria-hidden />} title={CONTACT_PAGE.open} body={SITE.hours} />
            <Info icon={<Phone className="size-4.5" aria-hidden />} title={CONTACT_PAGE.call} body={<a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="inline-flex min-h-10 items-center underline-offset-4 hover:underline">{SITE.phone}</a>} />
            <Info icon={<Mail className="size-4.5" aria-hidden />} title={CONTACT_PAGE.write} body={<a href={`mailto:${SITE.email}`} className="inline-flex min-h-10 items-center underline-offset-4 hover:underline">{SITE.email}</a>} />
          </div>
        </aside>
      </div>
    </PageShell>
  )
}

function Info({ icon, title, body, extra }: { icon: ReactNode; title: string; body: ReactNode; extra?: string }) {
  return (
    <div className="rounded-[18px] border border-line p-4">
      <p className="flex items-center gap-2 text-[14px] font-semibold text-ink">
        {icon}
        {title}
      </p>
      <p className="mt-1.5 text-[15px] text-ink-2">{body}</p>
      {extra && <p className="mt-1 text-[13.5px] text-muted">{extra}</p>}
    </div>
  )
}

/** A hand-drawn style map of the streets around the school. Decorative. */
function MapArt() {
  return (
    <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" role="img" aria-label="Map: the school is two streets up from the river at Cais do Sodré">
      <path d="M-10 250 C 80 230, 160 262, 250 240 S 380 250, 420 236 L 420 310 L -10 310 Z" fill="var(--color-sky)" stroke="var(--color-ink)" strokeWidth="2" />
      <text x="300" y="282" fontSize="13" fontWeight="600" fill="var(--color-ink)">Tejo river</text>
      <g fill="none" stroke="var(--color-card)" strokeWidth="14" strokeLinecap="round">
        <path d="M20 200 L 390 170" />
        <path d="M120 20 L 160 230" />
        <path d="M260 10 L 240 220" />
        <path d="M30 90 L 380 70" />
      </g>
      <g fill="none" stroke="var(--color-ink)" strokeWidth="1.5" strokeDasharray="4 5">
        <path d="M120 20 L 160 230" />
        <path d="M20 200 L 390 170" />
      </g>
      <rect x="40" y="110" width="60" height="60" rx="14" fill="var(--color-sprout)" stroke="var(--color-ink)" strokeWidth="2" />
      <text x="48" y="145" fontSize="12" fontWeight="600" fill="var(--color-ink)">Park</text>
      <rect x="290" y="95" width="70" height="56" rx="14" fill="var(--color-lilac)" stroke="var(--color-ink)" strokeWidth="2" />
      <text x="298" y="128" fontSize="12" fontWeight="600" fill="var(--color-ink)">Metro</text>
      <foreignObject x="168" y="95" width="70" height="70">
        <Mark className="size-[70px] animate-float" />
      </foreignObject>
      <rect x="150" y="168" width="104" height="26" rx="13" fill="var(--color-ink)" />
      <text x="202" y="186" fontSize="12.5" fontWeight="600" fill="#fff" textAnchor="middle">Lingotree</text>
    </svg>
  )
}
