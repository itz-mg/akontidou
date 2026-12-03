import { Button } from '../components/Button'
import { PageShell } from '../components/PageShell'
import { Pill } from '../components/Pill'
import { NOT_FOUND } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <PageShell word={NOT_FOUND.word} wordMax={260}>
      <div className="panel-dots mx-3 mb-3 flex flex-col items-center rounded-[20px] px-5 py-20 text-center md:py-28">
        <div className="flex flex-wrap justify-center gap-2" aria-hidden>
          <Pill tone="sprout" size="lg" className="-rotate-6">
            ¿Perdón?
          </Pill>
          <Pill tone="lilac" size="lg" className="rotate-3">
            Pardon ?
          </Pill>
          <Pill tone="sky" size="lg" className="-rotate-2">
            Wie bitte?
          </Pill>
        </div>
        <h1 className="mt-8 text-[clamp(30px,3.6vw,48px)] font-semibold tracking-[-0.03em] text-ink">{NOT_FOUND.title}</h1>
        <p className="mt-3 max-w-[46ch] text-[17px] text-muted">{NOT_FOUND.body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Button to="/" variant="primary">
            {NOT_FOUND.home}
          </Button>
          <Button to="/courses" variant="secondary">
            {NOT_FOUND.courses}
          </Button>
        </div>
      </div>
    </PageShell>
  )
}
