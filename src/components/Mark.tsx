import { cx } from '../lib/cx'

/** The Lingotree mark: six leaves around a seed, with a hard ink shadow. */
export function Mark({ className, shadow = true, title }: { className?: string; shadow?: boolean; title?: string }) {
  const leaves = [0, 60, 120, 180, 240, 300]
  const leaf = 'M0-5C6-11 7-20 0-29C-7-20-6-11 0-5Z'
  return (
    <svg viewBox="-36 -36 72 72" className={cx('overflow-visible', className)} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {shadow && (
        <g transform="translate(-3.5 3.5)" fill="var(--color-ink)">
          {leaves.map((r) => (
            <path key={r} d={leaf} transform={`rotate(${r})`} stroke="var(--color-ink)" strokeWidth="2.6" strokeLinejoin="round" />
          ))}
        </g>
      )}
      <g fill="#fff" stroke="var(--color-ink)" strokeWidth="2.6" strokeLinejoin="round">
        {leaves.map((r) => (
          <path key={r} d={leaf} transform={`rotate(${r})`} />
        ))}
      </g>
    </svg>
  )
}
