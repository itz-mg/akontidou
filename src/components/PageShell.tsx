import type { ReactNode } from 'react'

import { SITE } from '../content'
import { cx } from '../lib/cx'
import { FitWord } from './FitWord'
import { Nav } from './Nav'

/*
  Every page: the deep-navy stage, a giant sticker wordmark, and the white
  window card (nav on top) that holds the page. The card overlaps the bottom
  of the word, as if it were laid on top of it. On the home page the
  transparent Akontidou logo lockup stands in for the wordmark; because it
  has no background of its own it sits directly on the stage colour, so the
  edge is seamless.
*/
export function PageShell({ word, wordMax, wordFill = 0.9, children, className }: { word: string; wordMax?: number; wordFill?: number; children: ReactNode; className?: string }) {
  const brand = word === SITE.name
  return (
    <div className="px-3 pt-[clamp(18px,2.6vw,44px)] sm:px-[clamp(16px,8.75vw,140px)]">
      <div className="mx-auto max-w-[1400px]">
        {brand ? (
          <div className="-mx-[clamp(0px,7.5vw,128px)] max-sm:mx-0">
            <img
              src="/images/akontidou-logo.png"
              alt={SITE.fullName}
              className="mx-auto -mb-[clamp(24px,2.2vw,44px)] block h-auto w-[90%]"
            />
          </div>
        ) : (
          <FitWord text={word} max={wordMax} fill={wordFill} overlap={0.11} className="-mx-[clamp(0px,7.5vw,128px)] max-sm:mx-0" />
        )}
      </div>
      <div className={cx('relative z-10 mx-auto max-w-[1400px] rounded-[var(--radius-window)] bg-card shadow-window', className)}>
        <Nav />
        {children}
      </div>
    </div>
  )
}
