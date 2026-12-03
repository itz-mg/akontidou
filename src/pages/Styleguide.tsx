import { ArrowRight, Heart, Inbox, RotateCcw } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'

import { Accordion } from '../components/Accordion'
import { Button, type ButtonVariant } from '../components/Button'
import { CourseCard } from '../components/CourseCard'
import { EmptyState } from '../components/EmptyState'
import { Checkbox, ChoiceCard, FormError, Input, Select, Textarea } from '../components/Field'
import { FitWord } from '../components/FitWord'
import { LanguageCard } from '../components/LanguageCard'
import { Logo } from '../components/Logo'
import { Mark } from '../components/Mark'
import { Modal } from '../components/Modal'
import { PageShell } from '../components/PageShell'
import { Badge, Chip, Pill, type Tone } from '../components/Pill'
import { Segmented } from '../components/Segmented'
import { Skeleton } from '../components/Skeleton'
import { Stat } from '../components/Stat'
import { TeacherCard } from '../components/TeacherCard'
import { TestimonialCard } from '../components/TestimonialCard'
import { useToast } from '../components/Toast'
import { COURSES, LANGUAGES, PRICING_PAGE, STATS, TEACHERS, TESTIMONIALS } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const COLOURS: { group: string; items: { name: string; token: string; hex: string; note?: string }[] }[] = [
  {
    group: 'Stage',
    items: [
      { name: 'Stage', token: 'stage', hex: '#a983ee' },
      { name: 'Stage deep', token: 'stage-deep', hex: '#9168e0' },
      { name: 'Stage dot', token: 'stage-dot', hex: '#b897f2' },
      { name: 'Wordmark', token: 'wordmark', hex: '#ecdcfd' },
    ],
  },
  {
    group: 'Surface and line',
    items: [
      { name: 'Card', token: 'card', hex: '#ffffff' },
      { name: 'Panel', token: 'panel', hex: '#f7f7f9' },
      { name: 'Panel 2', token: 'panel-2', hex: '#efeff3' },
      { name: 'Line', token: 'line', hex: '#e6e6ec' },
      { name: 'Line strong', token: 'line-strong', hex: '#d4d4de' },
    ],
  },
  {
    group: 'Ink',
    items: [
      { name: 'Ink', token: 'ink', hex: '#14152b' },
      { name: 'Ink 2', token: 'ink-2', hex: '#2b2d45' },
      { name: 'Muted', token: 'muted', hex: '#5f6276', note: 'AA on panel' },
      { name: 'Faint', token: 'faint', hex: '#8a8d9e', note: 'placeholders, disabled only' },
    ],
  },
  {
    group: 'Accent',
    items: [
      { name: 'Accent', token: 'accent', hex: '#2557d6' },
      { name: 'Accent ink', token: 'accent-ink', hex: '#1f4cc4', note: 'text on white' },
      { name: 'Accent hover', token: 'accent-hover', hex: '#1c46b6' },
      { name: 'Accent soft', token: 'accent-soft', hex: '#e5ecfc' },
    ],
  },
  {
    group: 'Pastels',
    items: [
      { name: 'Sprout', token: 'sprout', hex: '#e3fbc8' },
      { name: 'Sprout deep', token: 'sprout-deep', hex: '#b9ec84' },
      { name: 'Lilac', token: 'lilac', hex: '#ebdcfc' },
      { name: 'Lilac deep', token: 'lilac-deep', hex: '#cdb1f6' },
      { name: 'Sky', token: 'sky', hex: '#d6e4f7' },
      { name: 'Sky deep', token: 'sky-deep', hex: '#a8c6ef' },
      { name: 'Sun', token: 'sun', hex: '#fff1b8' },
    ],
  },
  {
    group: 'Status',
    items: [
      { name: 'Danger', token: 'danger', hex: '#c22f3c' },
      { name: 'Danger soft', token: 'danger-soft', hex: '#fde8ea' },
      { name: 'Success', token: 'success', hex: '#1f7a3f' },
      { name: 'Success soft', token: 'success-soft', hex: '#e2f6e8' },
    ],
  },
]

const TYPE = [
  { name: 'Display wordmark', spec: 'Space Grotesk 700, fitted to width, -5.5% tracking', el: <span className="wordmark text-[88px]">Hola</span> },
  { name: 'Hero title', spec: '34–52px / 1.18, 600, -2.5%', el: <span className="text-[clamp(34px,3.45vw,52px)] leading-[1.18] font-semibold tracking-[-0.025em]">You <span className="text-accent-ink">talk</span></span> },
  { name: 'Page title (h1)', spec: '32–56px / 1.04, 600, -3.5%', el: <span className="text-[clamp(32px,4vw,56px)] leading-[1.04] font-semibold tracking-[-0.035em]">Find your course</span> },
  { name: 'Section title (h2)', spec: '28–44px / 1.08, 600, -3%', el: <span className="text-[clamp(28px,3.2vw,44px)] leading-[1.08] font-semibold tracking-[-0.03em]">Native teachers</span> },
  { name: 'Card title (h3)', spec: '19–20px, 600, -2%', el: <span className="text-[20px] font-semibold tracking-[-0.02em]">Spanish from zero</span> },
  { name: 'Lead', spec: '17–18px / 1.45, 400, muted', el: <span className="text-[17.5px] text-muted">Small conversation classes with native teachers.</span> },
  { name: 'Body', spec: '15–16px / 1.6, 400', el: <span className="text-[15.5px]">Two evenings a week in a group of six.</span> },
  { name: 'Small', spec: '13.5px, 500', el: <span className="text-[13.5px] font-medium text-muted">12 weeks, 3 h a week</span> },
]

const SPACING = [4, 8, 12, 16, 20, 24, 32, 40, 64, 96]
const RADII = [
  { name: 'xs', v: '8px' },
  { name: 'control', v: '12px' },
  { name: 'panel', v: '20px' },
  { name: 'card', v: '22px' },
  { name: 'window', v: '26px' },
  { name: 'pill', v: '9999px' },
]
const SHADOWS = [
  { name: 'card', v: 'var(--shadow-card)' },
  { name: 'lift', v: 'var(--shadow-lift)' },
  { name: 'window', v: 'var(--shadow-window)' },
  { name: 'hard', v: 'var(--shadow-hard)' },
]
const MOTION = [
  { name: 'fast · ease-out', d: 0.14, e: [0.22, 1, 0.36, 1] as const },
  { name: 'base · ease-out', d: 0.24, e: [0.22, 1, 0.36, 1] as const },
  { name: 'slow · ease-out', d: 0.48, e: [0.22, 1, 0.36, 1] as const },
  { name: 'spring (pills, pop)', d: 0.6, e: [0.34, 1.56, 0.64, 1] as const },
]
const VARIANTS: ButtonVariant[] = ['primary', 'dark', 'secondary', 'soft', 'ghost', 'danger']
const TONES: Tone[] = ['sprout', 'lilac', 'sky', 'ink', 'white', 'outline']

export function Styleguide() {
  useDocumentTitle('Style guide')
  const toast = useToast()
  const [replay, setReplay] = useState(0)
  const [seg, setSeg] = useState<'monthly' | 'term'>('monthly')
  const [choice, setChoice] = useState('a')
  const [modal, setModal] = useState(false)
  const [loading, setLoading] = useState(false)

  return (
    <PageShell word="Style guide" wordMax={200}>
      <div className="panel-dots mx-3 rounded-[20px] px-5 py-10 sm:px-10">
        <h1 className="text-[clamp(32px,4vw,56px)] leading-[1.04] font-semibold tracking-[-0.035em] text-ink">Lingotree design system</h1>
        <p className="mt-3 max-w-[60ch] text-[17px] text-muted">Every token and component the site uses, rendered by the real components. Tokens live in src/styles.css, copy in src/content.ts.</p>
        <nav aria-label="Style guide sections" className="mt-6 flex flex-wrap gap-1.5">
          {['Colour', 'Type', 'Spacing', 'Radii', 'Shadows', 'Motion', 'Brand', 'Buttons', 'Pills', 'Forms', 'Feedback', 'Cards'].map((s) => (
            <a key={s} href={`#sg-${s.toLowerCase()}`} className="round inline-flex h-10 items-center rounded-full bg-card px-3.5 text-[14px] font-medium text-ink shadow-[inset_0_0_0_1px_var(--color-line-strong)] hover:bg-lilac">
              {s}
            </a>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-16 px-5 py-14 sm:px-10">
        <Block id="colour" title="Colour">
          <div className="flex flex-col gap-8">
            {COLOURS.map((g) => (
              <div key={g.group}>
                <h3 className="text-[15px] font-semibold text-ink">{g.group}</h3>
                <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                  {g.items.map((c) => (
                    <li key={c.token} className="overflow-hidden rounded-[16px] border border-line">
                      <div className="h-20" style={{ background: `var(--color-${c.token})` }} />
                      <div className="p-3">
                        <p className="text-[14px] font-semibold text-ink">{c.name}</p>
                        <p className="font-mono text-[12.5px] text-muted">{c.hex}</p>
                        {c.note && <p className="mt-0.5 text-[12.5px] text-muted">{c.note}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Block>

        <Block id="type" title="Type">
          <p className="text-[15px] text-muted">Space Grotesk for everything, from Google Fonts.</p>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {TYPE.map((t) => (
              <li key={t.name} className="grid gap-2 py-5 md:grid-cols-[220px_1fr] md:items-center">
                <div>
                  <p className="text-[14px] font-semibold text-ink">{t.name}</p>
                  <p className="text-[13px] text-muted">{t.spec}</p>
                </div>
                <div className="min-w-0 overflow-hidden text-ink">{t.el}</div>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="spacing" title="Spacing">
          <ul className="flex flex-col gap-2">
            {SPACING.map((s) => (
              <li key={s} className="flex items-center gap-4">
                <span className="w-12 font-mono text-[13px] text-muted">{s}px</span>
                <span className="round h-4 rounded-full bg-lilac-deep" style={{ width: s * 3 }} />
              </li>
            ))}
          </ul>
        </Block>

        <Block id="radii" title="Radii">
          <p className="text-[15px] text-muted">Everything rounded is a squircle; true circles opt out with the round class.</p>
          <ul className="mt-4 flex flex-wrap gap-4">
            {RADII.map((r) => (
              <li key={r.name} className="flex flex-col items-center gap-2">
                <span className={`size-20 border-2 border-ink bg-sky ${r.name === 'pill' ? 'round' : ''}`} style={{ borderRadius: r.v }} />
                <span className="text-[13px] text-ink">
                  {r.name} <span className="text-muted">{r.v}</span>
                </span>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="shadows" title="Shadows">
          <ul className="flex flex-wrap gap-6">
            {SHADOWS.map((s) => (
              <li key={s.name} className="flex flex-col items-center gap-3">
                <span className="size-28 rounded-[var(--radius-card)] bg-card" style={{ boxShadow: s.v }} />
                <span className="text-[13px] text-ink">{s.name}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block
          id="motion"
          title="Motion"
          action={
            <Button variant="secondary" size="sm" onClick={() => setReplay((r) => r + 1)} icon={<RotateCcw className="size-4" aria-hidden />}>
              Replay
            </Button>
          }
        >
          <ul className="flex flex-col gap-3">
            {MOTION.map((m) => (
              <li key={m.name} className="grid items-center gap-2 sm:grid-cols-[180px_1fr] sm:gap-4">
                <span className="text-[14px] text-ink">
                  {m.name} <span className="text-muted">{Math.round(m.d * 1000)}ms</span>
                </span>
                <div className="round relative h-11 overflow-hidden rounded-full bg-panel">
                  <motion.span key={replay} className="round absolute top-1 size-9 rounded-full bg-accent" initial={{ left: '4px' }} animate={{ left: 'calc(100% - 40px)' }} transition={{ duration: m.d, ease: m.e }} />
                </div>
              </li>
            ))}
            <li className="grid items-center gap-2 sm:grid-cols-[180px_1fr] sm:gap-4">
              <span className="text-[14px] text-ink">Pill drop (hero)</span>
              <div className="flex h-24 items-end gap-2 overflow-hidden rounded-[16px] bg-panel p-2">
                {(['sprout', 'lilac', 'sky'] as const).map((t, i) => (
                  <motion.span key={`${replay}-${t}`} initial={{ y: -120, rotate: -30 }} animate={{ y: 0, rotate: [-6, 8, -3][i] }} transition={{ type: 'spring', stiffness: 210, damping: 17, delay: i * 0.08 }}>
                    <Pill tone={t} size="lg">
                      Tag {i + 1}
                    </Pill>
                  </motion.span>
                ))}
              </div>
            </li>
          </ul>
          <p className="mt-4 text-[14px] text-muted">Keyframes: float, wave (pronunciation bars), marquee (reviews), spin-slow (footer mark), pop. All stop under reduced motion.</p>
        </Block>

        <Block id="brand" title="Brand">
          <div className="grid gap-4 md:grid-cols-[auto_1fr] md:items-center">
            <div className="flex items-center gap-6 rounded-[var(--radius-card)] border border-line p-6">
              <Logo />
              <Mark className="size-14" />
            </div>
            <div className="stage-dots rounded-[var(--radius-card)] px-4 py-6">
              <FitWord text="Lingotree" overlap={0} fill={0.9} />
            </div>
          </div>
        </Block>

        <Block id="buttons" title="Buttons">
          <div className="overflow-x-auto" role="region" aria-label="Button states" tabIndex={0}>
            <table className="w-full min-w-[760px] border-separate border-spacing-y-2 text-left">
              <thead>
                <tr className="text-[13px] text-muted">
                  {['Variant', 'Default', 'Hover', 'Focus', 'Pressed', 'Disabled', 'Loading'].map((h) => (
                    <th key={h} scope="col" className="font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {VARIANTS.map((v) => (
                  <tr key={v}>
                    <th scope="row" className="pr-4 text-[14px] font-medium text-ink">
                      {v}
                    </th>
                    <td><Button variant={v} size="sm">Book</Button></td>
                    <td><Button variant={v} size="sm" force="hover">Book</Button></td>
                    <td><Button variant={v} size="sm" force="focus">Book</Button></td>
                    <td><Button variant={v} size="sm" force="pressed">Book</Button></td>
                    <td><Button variant={v} size="sm" disabled>Book</Button></td>
                    <td><Button variant={v} size="sm" loading>Book</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg" iconRight={<ArrowRight className="size-4" aria-hidden />}>
              Large with icon
            </Button>
            <Button size="md" variant="secondary" loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1500) }}>
              {loading ? 'Loading' : 'Click to load'}
            </Button>
          </div>
        </Block>

        <Block id="pills" title="Pills, chips and badges">
          <div className="flex flex-col gap-5">
            {(['sm', 'md', 'lg'] as const).map((size) => (
              <div key={size} className="flex flex-wrap items-center gap-2">
                <span className="w-10 text-[13px] text-muted">{size}</span>
                {TONES.map((t) => (
                  <Pill key={t} tone={t} size={size}>
                    {t}
                  </Pill>
                ))}
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-2">
              <span className="w-10 text-[13px] text-muted">chip</span>
              <Chip>Default</Chip>
              <Chip force="hover">Hover</Chip>
              <Chip force="focus">Focus</Chip>
              <Chip active>Active</Chip>
              <Chip disabled>Disabled</Chip>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Badge>Winter term now enrolling</Badge>
              <Segmented label="Billing" value={seg} onChange={setSeg} options={[{ value: 'monthly', label: 'Monthly' }, { value: 'term', label: 'By term' }]} />
            </div>
          </div>
        </Block>

        <Block id="forms" title="Form controls">
          <div className="grid gap-5 md:grid-cols-3">
            <Input label="Default" placeholder="you@example.com" />
            <Input label="Hover" placeholder="you@example.com" force="hover" />
            <Input label="Focus" placeholder="you@example.com" force="focus" />
            <Input label="Filled with hint" defaultValue="Marta Kowalska" hint="As it appears on your ID" />
            <Input label="Error" defaultValue="marta@" error="Enter a valid email address." />
            <Input label="Disabled" defaultValue="Locked" disabled />
            <Select label="Select" defaultValue="Work">
              {['Travel', 'Work', 'An exam'].map((g) => (
                <option key={g}>{g}</option>
              ))}
            </Select>
            <Textarea label="Textarea" optional placeholder="Tell us about your goals" />
            <div className="flex flex-col gap-1">
              <Checkbox label="Unchecked" />
              <Checkbox label="Checked" defaultChecked />
              <Checkbox label="Disabled" disabled />
            </div>
          </div>
          <fieldset className="mt-6 grid gap-2 sm:grid-cols-3">
            <legend className="mb-2 text-[14px] font-medium text-ink">Choice cards</legend>
            <ChoiceCard name="sg" value="a" checked={choice === 'a'} onChange={() => setChoice('a')} title="Checked" body="Mon & Wed, 18:30" />
            <ChoiceCard name="sg" value="b" checked={choice === 'b'} onChange={() => setChoice('b')} title="Unchecked" body="Tue & Thu, 19:00" aside={<Pill size="sm">5 seats left</Pill>} />
            <ChoiceCard name="sg" value="c" checked={false} onChange={() => {}} disabled title="Disabled" body="Sat, 10:00" aside={<Pill tone="outline" size="sm">Full</Pill>} />
          </fieldset>
        </Block>

        <Block id="feedback" title="Feedback and overlays">
          <div className="grid gap-4 md:grid-cols-2">
            <FormError>We could not reach the server. Check your connection and try again.</FormError>
            <div className="flex flex-wrap gap-2">
              <Button variant="dark" onClick={() => setModal(true)}>
                Open modal
              </Button>
              <Button variant="secondary" onClick={() => toast('Saved to your lessons')}>
                Show toast
              </Button>
            </div>
            <EmptyState icon={<Inbox className="size-5" aria-hidden />} title="Empty state" body="Nothing here yet. This is what an empty list looks like." action={<Button size="sm">Call to action</Button>} />
            <div className="flex flex-col gap-3">
              <Skeleton className="h-36" />
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-5 w-1/2" />
            </div>
            <div className="md:col-span-2">
              <Accordion items={PRICING_PAGE.faq.slice(0, 3)} />
            </div>
          </div>
          <Modal open={modal} onClose={() => setModal(false)} title="A modal" footer={<><Button variant="secondary" onClick={() => setModal(false)}>Cancel</Button><Button onClick={() => setModal(false)}>Confirm</Button></>}>
            <p className="text-[15.5px] text-muted">Focus is trapped inside; Escape or the backdrop closes it and focus returns to the button that opened it.</p>
          </Modal>
        </Block>

        <Block id="cards" title="Cards">
          <div className="grid gap-4 md:grid-cols-3">
            <Labelled label="Course card">
              <CourseCard course={COURSES[0]} />
            </Labelled>
            <Labelled label="Course card, hover">
              <CourseCard course={COURSES[6]} force="hover" />
            </Labelled>
            <Labelled label="Teacher card">
              <TeacherCard teacher={TEACHERS[2]} />
            </Labelled>
            <Labelled label="Language card">
              <LanguageCard language={LANGUAGES[1]} count={2} />
            </Labelled>
            <Labelled label="Testimonial">
              <TestimonialCard t={TESTIMONIALS[1]} />
            </Labelled>
            <Labelled label="Stat">
              <div className="rounded-[var(--radius-card)] border border-line p-6">
                <Stat {...STATS[0]} />
              </div>
            </Labelled>
          </div>
          <p className="mt-6 flex items-center gap-2 text-[14px] text-muted">
            <Heart className="size-4" aria-hidden /> The heart on a course card saves it to My lessons.
          </p>
        </Block>
      </div>
    </PageShell>
  )
}

function Block({ id, title, action, children }: { id: string; title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section id={`sg-${id}`} aria-labelledby={`sg-${id}-title`} className="scroll-mt-6">
      <div className="mb-5 flex items-center justify-between gap-4 border-b border-line pb-3">
        <h2 id={`sg-${id}-title`} className="text-[24px] font-semibold tracking-[-0.025em] text-ink">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}

function Labelled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[13px] font-medium text-muted">{label}</span>
      {children}
    </div>
  )
}
