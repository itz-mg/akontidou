import { img, type ImageKey } from '../lib/images'
import { cx } from '../lib/cx'

export function Photo({ name, alt, className, eager }: { name: ImageKey; alt: string; className?: string; eager?: boolean }) {
  return <img src={img(name)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className={cx('block h-full w-full bg-panel-2 object-cover', className)} />
}
