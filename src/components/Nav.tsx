import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { NAV } from '../content'
import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { useFocusTrap } from '../lib/useFocusTrap'
import { Button } from './Button'
import { Logo } from './Logo'

/** The bar along the top of the white window card. */
export function Nav() {
  const { student } = useStore()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="relative z-20 flex h-16 items-center justify-between gap-4 px-4 sm:px-5">
      <Logo />
      <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
        {NAV.map((n) => (
          <NavLink
            key={n.to}
            to={n.to}
            className={({ isActive }) =>
              cx('rounded-[10px] px-3 py-2 text-[14px] transition-colors', isActive ? 'font-semibold text-ink' : 'text-ink-2 hover:bg-panel hover:text-ink')
            }
          >
            {n.label}
          </NavLink>
        ))}
      </nav>
      <div className="flex items-center gap-1.5">
        <Link to="/account" className="hidden h-9 items-center rounded-[10px] px-3 text-[14px] text-ink-2 hover:bg-panel hover:text-ink sm:inline-flex">
          {student ? 'My lessons' : 'Log in'}
        </Link>
        <span className="hidden sm:inline-flex">
          <Button to="/trial" variant="dark" size="sm">
            Book a free trial
          </Button>
        </span>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="flex size-11 items-center justify-center rounded-[12px] text-ink hover:bg-panel lg:hidden"
        >
          <Menu className="size-5" aria-hidden />
        </button>
      </div>
      <AnimatePresence>{open && <MenuDrawer onClose={() => setOpen(false)} signedIn={!!student} />}</AnimatePresence>
    </header>
  )
}

function MenuDrawer({ onClose, signedIn }: { onClose: () => void; signedIn: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useFocusTrap(ref, true, onClose)
  return (
    <div className="fixed inset-0 z-[70] lg:hidden">
      <motion.div className="absolute inset-0 bg-ink/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} aria-hidden />
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', stiffness: 380, damping: 38 }}
        className="stage-dots absolute inset-y-0 right-0 flex w-[min(380px,100%)] flex-col gap-2 p-3"
      >
        <div className="flex flex-1 flex-col rounded-[var(--radius-window)] bg-card p-4 shadow-window">
          <div className="flex items-center justify-between">
            <Logo />
            <button type="button" onClick={onClose} aria-label="Close menu" className="flex size-11 items-center justify-center rounded-[12px] hover:bg-panel">
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-6 flex flex-col">
            {[...NAV, { label: 'Placement test', to: '/placement' }, { label: 'Contact', to: '/contact' }, { label: signedIn ? 'My lessons' : 'Log in', to: '/account' }].map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) => cx('flex min-h-13 items-center rounded-[12px] px-3 text-[22px] font-semibold tracking-tight', isActive ? 'bg-lilac text-ink' : 'text-ink hover:bg-panel')}
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <Button to="/trial" variant="primary" size="lg" className="mt-auto w-full">
            Book a free trial
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
