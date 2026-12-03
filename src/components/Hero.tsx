import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useRef } from 'react'

import { HERO, HERO_PILLS } from '../content'
import { Button } from './Button'
import { Badge } from './Pill'
import { PillPile } from './PillPile'

export function Hero() {
  const panel = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const rise = (d: number) => (reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d, ease: [0.22, 1, 0.36, 1] as const } })
  return (
    <section aria-labelledby="hero-title" className="px-3 pb-3">
      <div ref={panel} className="panel-dots relative flex min-h-[clamp(500px,calc(100svh-392px),700px)] flex-col items-center overflow-hidden rounded-[20px] px-5 pt-[clamp(40px,5.6vh,96px)] pb-[184px] text-center max-md:min-h-0 max-md:pb-[236px]">
        <motion.div {...rise(0)}>
          <Badge>{HERO.badge}</Badge>
        </motion.div>
        <motion.h1 {...rise(0.06)} id="hero-title" className="mt-5 max-w-[22ch] text-[clamp(28px,3vw,44px)] leading-[1.2] font-semibold tracking-[-0.025em] text-balance text-ink">
          {HERO.titleA} <span className="text-accent-ink">{HERO.highlightA}</span> {HERO.titleB} <span className="text-accent-ink">{HERO.highlightB}</span>
        </motion.h1>
        <motion.p {...rise(0.12)} className="mt-5 max-w-[58ch] text-[clamp(16px,1.25vw,18px)] leading-[1.45] text-pretty text-muted">
          {HERO.body}
        </motion.p>
        <motion.div {...rise(0.18)} className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <Button to={HERO.secondaryTo} variant="ghost" size="md" className="text-[16.5px]">
            {HERO.secondary}
          </Button>
          <Button to={HERO.primaryTo} variant="primary" size="md" className="text-[16.5px]" iconRight={<ArrowRight className="size-4" aria-hidden />}>
            {HERO.primary}
          </Button>
        </motion.div>
        <PillPile pills={HERO_PILLS} bounds={panel} />
      </div>
    </section>
  )
}
