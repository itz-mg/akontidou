import { CalendarDays, Clock, Heart } from 'lucide-react'
import { Link } from 'react-router'

import { FORMATS, LANGUAGES, type Course } from '../content'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { Photo } from './Photo'
import { Pill } from './Pill'

export const formatPrice = (c: Pick<Course, 'price' | 'priceUnit'>) => `€${c.price} / ${c.priceUnit}`

export function CourseCard({ course, force }: { course: Course; force?: 'hover' }) {
  const { saved, toggleSaved } = useStore()
  const lang = LANGUAGES.find((l) => l.id === course.language)!
  const format = FORMATS.find((f) => f.id === course.format)!
  const isSaved = saved.includes(course.slug)
  const seats = course.sessions.reduce((s, x) => s + x.seatsLeft, 0)
  return (
    <article
      data-force={force}
      className="group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-card transition-[box-shadow,transform,border-color] duration-300 ease-out has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-accent hover:-translate-y-1 hover:border-line-strong hover:shadow-lift data-[force=hover]:-translate-y-1 data-[force=hover]:shadow-lift"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Photo name={course.image} alt="" className="transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        <div className="absolute top-3 left-3 flex gap-1.5">
          <Pill tone={lang.tone} size="sm" className="font-semibold">
            {course.level}
          </Pill>
          <Pill tone="white" size="sm">
            {format.short}
          </Pill>
        </div>
      </div>
      <button
        type="button"
        onClick={() => toggleSaved(course.slug)}
        aria-pressed={isSaved}
        aria-label={isSaved ? `Remove ${course.title} from saved` : `Save ${course.title}`}
        className={cx('round absolute top-2 right-2 z-10 flex size-11 items-center justify-center rounded-full bg-card/95 shadow-card transition-colors hover:bg-card', isSaved ? 'text-danger' : 'text-ink')}
      >
        <Heart className={cx('size-[18px]', isSaved && 'fill-current')} aria-hidden />
      </button>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-[13.5px] font-medium text-muted">{lang.name}</p>
        <h3 className="text-[20px] leading-tight font-semibold tracking-[-0.02em] text-ink">
          <Link to={`/courses/${course.slug}`} className="inline-flex min-h-10 items-center after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {course.title}
          </Link>
        </h3>
        <p className="line-clamp-2 text-[14.5px] leading-relaxed text-muted">{course.summary}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 text-[13.5px] text-ink-2">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-3.5" aria-hidden /> {course.weeks} weeks
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" aria-hidden /> {course.hoursPerWeek} h a week
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-line pt-3">
          <span className="text-[16px] font-semibold text-ink">{formatPrice(course)}</span>
          <span className={cx('text-[13.5px] font-medium', seats <= 3 ? 'text-danger' : 'text-sprout-ink')}>{seats <= 3 ? `${seats} seats left` : 'Places open'}</span>
        </div>
      </div>
    </article>
  )
}
