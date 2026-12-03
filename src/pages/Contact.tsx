import { CheckCircle2, Clock, MapPin, Phone, Star } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'

import { Button } from '../components/Button'
import { FormError, Input, Select, Textarea } from '../components/Field'
import { PageIntro } from '../components/PageIntro'
import { PageShell } from '../components/PageShell'
import { CONTACT_PAGE, SITE } from '../content'
import { postJson } from '../lib/api'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateContact, type FieldErrors } from '../shared/validation'

export function Contact() {
  useDocumentTitle('Contact')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState(CONTACT_PAGE.topics[0])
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
      <div className="grid gap-10 px-5 pt-10 pb-16 sm:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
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
              <Textarea
                label={CONTACT_PAGE.message}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                error={errors.message}
                hint={`${message.trim().length} / 2,000`}
                maxLength={2000}
              />
              <div>
                <Button type="submit" size="lg" loading={loading}>
                  {loading ? CONTACT_PAGE.sending : CONTACT_PAGE.submit}
                </Button>
              </div>
            </form>
          )}

          <div className="mt-10 rounded-[var(--radius-card)] border border-line p-6">
            <p className="text-[12.5px] font-semibold tracking-[0.14em] text-muted uppercase">The school</p>
            <p className="mt-2 text-[22px] leading-tight font-semibold tracking-[-0.025em] text-ink">{SITE.fullName}</p>
            <p className="mt-1 text-[16px] text-ink-2">{SITE.greekName}</p>
            <p className="mt-3 text-[15px] text-muted">Head of school: {SITE.owner}</p>
            <p className="mt-1 inline-flex items-center gap-1.5 text-[14.5px] text-muted">
              <Star className="size-3.5 fill-highlight text-highlight" aria-hidden />
              {SITE.rating.value} / 5 from {SITE.rating.count} Google reviews
            </p>
          </div>
        </div>

        <aside aria-label="School details" className="flex flex-col gap-3">
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-panel">
            <iframe
              title={CONTACT_PAGE.mapTitle}
              src={SITE.maps.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block aspect-[4/3] w-full"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <Info icon={<MapPin className="size-4.5" aria-hidden />} title={CONTACT_PAGE.visit} body={CONTACT_PAGE.visitBody} extra={CONTACT_PAGE.directions} href={SITE.maps.directions} />
            <Info
              icon={<Clock className="size-4.5" aria-hidden />}
              title={CONTACT_PAGE.open}
              body={
                <>
                  {CONTACT_PAGE.hoursWeek}
                  <br />
                  {CONTACT_PAGE.hoursWeekend}
                </>
              }
            />
            <Info
              icon={<Phone className="size-4.5" aria-hidden />}
              title={CONTACT_PAGE.call}
              body={
                <a href={SITE.phoneHref} className="inline-flex min-h-10 items-center underline-offset-4 hover:underline">
                  {SITE.phone}
                </a>
              }
            />
            <Info icon={<Star className="size-4.5" aria-hidden />} title={CONTACT_PAGE.ratingLabel} body={`${SITE.rating.value} / 5 · ${SITE.rating.count} reviews`} extra="Google" />
          </div>
        </aside>
      </div>
    </PageShell>
  )
}

function Info({ icon, title, body, extra, href }: { icon: ReactNode; title: string; body: ReactNode; extra?: string; href?: string }) {
  return (
    <div className="rounded-[18px] border border-line p-4">
      <p className="flex items-center gap-2 text-[14px] font-semibold text-ink">
        {icon}
        {title}
      </p>
      <p className="mt-1.5 text-[15px] text-ink-2">{body}</p>
      {extra &&
        (href ? (
          <a href={href} target="_blank" rel="noreferrer" className="mt-1 inline-flex text-[13.5px] text-accent-ink underline-offset-4 hover:underline">
            {extra}
          </a>
        ) : (
          <p className="mt-1 text-[13.5px] text-muted">{extra}</p>
        ))}
    </div>
  )
}
