import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import type { LanguageId, LevelId } from '../content'

/*
  Everything the visitor does is kept in localStorage under one key: who
  signed in on this device, their bookings, placement result, saved courses
  and the week's speaking-plan ticks. Swap this for D1 when you add accounts.
*/

export type Booking = {
  ref: string
  kind: 'trial' | 'course'
  title: string
  language: LanguageId
  level: LevelId
  where: string
  when: string
  createdAt: number
}

export type Placement = { language: LanguageId; level: LevelId; score: number; max: number; at: number }

type State = {
  student: { name: string; email: string } | null
  bookings: Booking[]
  placement: Placement | null
  saved: string[]
  plan: boolean[]
}

const KEY = 'lingotree:v1'
const EMPTY: State = { student: null, bookings: [], placement: null, saved: [], plan: [false, false, false, false, false] }

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as Partial<State>
    return {
      student: parsed.student ?? null,
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      placement: parsed.placement ?? null,
      saved: Array.isArray(parsed.saved) ? parsed.saved : [],
      plan: Array.isArray(parsed.plan) && parsed.plan.length === 5 ? parsed.plan : EMPTY.plan,
    }
  } catch {
    return EMPTY
  }
}

type Store = State & {
  signIn: (student: { name: string; email: string }) => void
  signOut: () => void
  addBooking: (b: Booking) => void
  cancelBooking: (ref: string) => void
  setPlacement: (p: Placement | null) => void
  toggleSaved: (slug: string) => void
  togglePlan: (i: number) => void
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* storage full or blocked: keep working in memory */
    }
  }, [state])

  const signIn = useCallback((student: State['student']) => setState((s) => ({ ...s, student })), [])
  const signOut = useCallback(() => setState((s) => ({ ...s, student: null })), [])
  const addBooking = useCallback((b: Booking) => setState((s) => ({ ...s, bookings: [b, ...s.bookings] })), [])
  const cancelBooking = useCallback((ref: string) => setState((s) => ({ ...s, bookings: s.bookings.filter((b) => b.ref !== ref) })), [])
  const setPlacement = useCallback((placement: Placement | null) => setState((s) => ({ ...s, placement })), [])
  const toggleSaved = useCallback(
    (slug: string) => setState((s) => ({ ...s, saved: s.saved.includes(slug) ? s.saved.filter((x) => x !== slug) : [...s.saved, slug] })),
    [],
  )
  const togglePlan = useCallback((i: number) => setState((s) => ({ ...s, plan: s.plan.map((v, j) => (j === i ? !v : v)) })), [])

  const value = useMemo(
    () => ({ ...state, signIn, signOut, addBooking, cancelBooking, setPlacement, toggleSaved, togglePlan }),
    [state, signIn, signOut, addBooking, cancelBooking, setPlacement, toggleSaved, togglePlan],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useStore outside StoreProvider')
  return v
}
