import { motion, useReducedMotion } from 'motion/react'
import type { RefObject } from 'react'

import type { PillTone } from '../content'
import { cx } from '../lib/cx'
import { TONES } from './Pill'

type P = { label: string; tone: PillTone; x: number; y: number; r: number }

/*
  The heap of feature tags at the bottom of the hero. They drop in on load
  with a spring and can be dragged around inside the hero panel. Purely
  decorative (the same features are listed in the sections below), so the
  heap is hidden from assistive tech.
*/
export function PillPile({ pills, bounds, className }: { pills: P[]; bounds: RefObject<HTMLElement | null>; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <div aria-hidden className={cx('pointer-events-none absolute inset-x-0 bottom-0 select-none', className)}>
      {/* Desktop: placed heap */}
      <div className="absolute inset-x-[14px] bottom-0 hidden h-[170px] md:block">
        {pills.map((p, i) => (
          <motion.div
            key={p.label}
            drag
            dragConstraints={bounds}
            dragElastic={0.12}
            dragTransition={{ power: 0.25, timeConstant: 220 }}
            whileDrag={{ scale: 1.06, zIndex: 40 }}
            style={{ left: `${p.x}%`, bottom: p.y, zIndex: i }}
            className="pointer-events-auto absolute cursor-grab touch-none active:cursor-grabbing"
          >
            <motion.span
              className="block"
              initial={reduce ? false : { y: -460, opacity: 0, rotate: p.r + (i % 2 ? 40 : -40) }}
              animate={{ y: 0, opacity: 1, rotate: p.r }}
              transition={{ type: 'spring', stiffness: 210, damping: 17, mass: 0.9, delay: reduce ? 0 : 0.35 + i * 0.055 }}
            >
              <span className={cx('round inline-flex h-[46px] items-center rounded-full px-[22px] text-[clamp(15px,1.25vw,18.5px)] font-medium whitespace-nowrap text-ink', TONES[p.tone])}>{p.label}</span>
            </motion.span>
          </motion.div>
        ))}
      </div>
      {/* Mobile: a looser cluster */}
      <div className="flex flex-wrap justify-center gap-x-1 gap-y-0 px-2 pb-3 md:hidden">
        {pills.slice(0, 8).map((p, i) => (
          <motion.span key={p.label} drag dragConstraints={bounds} dragElastic={0.12} className="pointer-events-auto inline-flex touch-none">
            <motion.span
              initial={reduce ? false : { y: -260, opacity: 0 }}
              animate={{ y: 0, opacity: 1, rotate: [-8, 5, -3, 9, -6, 4, -10, 6][i] }}
              transition={{ type: 'spring', stiffness: 220, damping: 18, delay: reduce ? 0 : 0.3 + i * 0.05 }}
              className={cx('round inline-flex h-10 items-center rounded-full px-4 text-[14.5px] font-medium whitespace-nowrap text-ink', TONES[p.tone])}
            >
              {p.label}
            </motion.span>
          </motion.span>
        ))}
      </div>
    </div>
  )
}
