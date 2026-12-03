import { useLayoutEffect, useRef, useState } from 'react'

import { cx } from '../lib/cx'

/*
  The giant stage wordmark. A hidden copy at 100px is measured and the visible
  word gets the font size that fills the container's width (capped at `max`),
  so any word fits at any width.
*/
export function FitWord({ text, max = 2000, fill = 0.97, overlap = 0.1, className }: { text: string; max?: number; fill?: number; overlap?: number; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const probe = useRef<HTMLSpanElement>(null)
  const [size, setSize] = useState<number | null>(null)

  useLayoutEffect(() => {
    const el = wrap.current
    const p = probe.current
    if (!el || !p) return
    const fit = () => {
      const natural = p.getBoundingClientRect().width
      if (natural) setSize(Math.min(max, (el.clientWidth * fill * 100) / natural))
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    document.fonts?.load('700 100px "Space Grotesk"').then(fit).catch(() => {})
    document.fonts?.ready.then(fit).catch(() => {})
    return () => ro.disconnect()
  }, [text, max, fill])

  return (
    <div ref={wrap} aria-hidden className={cx('relative flex justify-center', className)}>
      <span className="pointer-events-none invisible absolute top-0 left-0 size-0 overflow-hidden">
        <span ref={probe} className="wordmark inline-block whitespace-nowrap pl-[0.05em]" style={{ fontSize: 100 }}>
          {text}
        </span>
      </span>
      <span className="wordmark block whitespace-nowrap pl-[0.05em]" style={{ fontSize: size ?? 100, marginBottom: `-${overlap}em`, visibility: size ? 'visible' : 'hidden' }}>
        {text}
      </span>
    </div>
  )
}
