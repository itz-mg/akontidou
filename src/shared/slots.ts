/*
  Trial-lesson slots: the next eight school days (no Sundays), four times a
  day. A few are marked taken by a fixed hash so the calendar looks lived-in;
  replace this with your timetable or booking system.
*/
import { TRIAL_TIMES } from '../content'

export type Day = { iso: string; weekday: string; day: number; month: string }

const pad = (n: number) => String(n).padStart(2, '0')
export const toIso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export function upcomingDays(from: Date, count = 8): Day[] {
  const days: Day[] = []
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  while (days.length < count) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() === 0) continue
    days.push({
      iso: toIso(d),
      weekday: d.toLocaleDateString('en-GB', { weekday: 'short' }),
      day: d.getDate(),
      month: d.toLocaleDateString('en-GB', { month: 'short' }),
    })
  }
  return days
}

function hash(s: string) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return Math.abs(h)
}

export const isTaken = (iso: string, time: string) => hash(`${iso}T${time}`) % 4 === 0

export const timesFor = (iso: string) => {
  const saturday = new Date(`${iso}T12:00:00`).getDay() === 6
  return saturday ? TRIAL_TIMES.slice(0, 2) : TRIAL_TIMES
}

export function isSlotOpen(iso: string, time: string, now: Date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false
  // Accept a day either side of the server's calendar so visitors in any time zone can book.
  const day = new Date(`${iso}T12:00:00Z`)
  if (Number.isNaN(day.getTime()) || day.getUTCDay() === 0) return false
  const diff = (day.getTime() - now.getTime()) / 86_400_000
  if (diff < -1 || diff > 14) return false
  return timesFor(iso).includes(time) && !isTaken(iso, time)
}

export function formatSlot(iso: string, time: string) {
  const d = new Date(`${iso}T12:00:00`)
  return `${d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}, ${time}`
}
