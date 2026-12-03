import { LANGUAGES, type Teacher } from '../content'
import { cx } from '../lib/cx'
import { Photo } from './Photo'
import { Pill } from './Pill'

const BG = { sprout: 'bg-sprout', lilac: 'bg-lilac', sky: 'bg-sky' } as const

export function TeacherCard({ teacher, onOpen, compact }: { teacher: Teacher; onOpen?: () => void; compact?: boolean }) {
  const body = (
    <>
      <div className={cx('relative aspect-square overflow-hidden rounded-[18px]', BG[teacher.tone])}>
        <Photo name={teacher.image} alt={`Portrait of ${teacher.name}`} className="transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
      </div>
      <div className="flex flex-col gap-1 px-1 pt-3 text-left">
        <p className="text-[18px] font-semibold tracking-[-0.02em] text-ink">{teacher.name}</p>
        <p className="text-[14px] text-muted">
          {teacher.role}, from {teacher.from}
        </p>
        {!compact && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {teacher.languages.map((id) => {
              const l = LANGUAGES.find((x) => x.id === id)!
              return (
                <Pill key={id} tone={l.tone} size="sm">
                  {l.name}
                </Pill>
              )
            })}
            <Pill tone="outline" size="sm">
              {teacher.years} years teaching
            </Pill>
          </div>
        )}
      </div>
    </>
  )
  if (!onOpen) return <div className="group">{body}</div>
  return (
    <button type="button" onClick={onOpen} aria-haspopup="dialog" className="group flex flex-col rounded-[20px] p-1 text-left transition-colors hover:bg-panel focus-visible:outline-offset-2">
      {body}
    </button>
  )
}
