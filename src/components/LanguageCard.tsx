import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import type { LANGUAGES } from '../content'
import { cx } from '../lib/cx'

const BG = { sprout: 'bg-sprout', lilac: 'bg-lilac', sky: 'bg-sky' } as const

export function LanguageCard({ language, count, index = 0 }: { language: (typeof LANGUAGES)[number]; count: number; index?: number }) {
  return (
    <Link
      to={`/courses?language=${language.id}`}
      className={cx(
        'group relative flex min-h-[168px] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] p-5 transition-transform duration-300 ease-[var(--ease-spring)] hover:-translate-y-1',
        index % 2 ? 'hover:rotate-[1.5deg]' : 'hover:-rotate-[1.5deg]',
        BG[language.tone],
      )}
    >
      <span className="text-[clamp(28px,2.6vw,38px)] leading-none font-bold tracking-[-0.04em] text-ink">{language.hello}</span>
      <span className="flex items-end justify-between gap-2">
        <span>
          <span className="block text-[17px] font-semibold text-ink">{language.name}</span>
          <span className="block text-[13.5px] text-ink-2">{count === 1 ? '1 course' : `${count} courses`} this term</span>
        </span>
        <span className="round flex size-10 items-center justify-center rounded-full bg-card text-ink transition-transform duration-300 group-hover:rotate-45">
          <ArrowUpRight className="size-4.5" aria-hidden />
        </span>
      </span>
    </Link>
  )
}
