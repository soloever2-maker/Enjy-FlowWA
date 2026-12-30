// Shared class catalog and schedule contract (keep identical in both web projects).
import { supabase } from './supabase'

export const CAIRO_TIME_ZONE = 'Africa/Cairo'
const keyFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: CAIRO_TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit',
})

export function cairoDateKey(value: Date | string = new Date()): string {
  const parts = keyFormatter.formatToParts(new Date(value))
  const get = (type: string) => parts.find(p => p.type === type)?.value
  return [get('year'), get('month'), get('day')].join('-')
}

export function addDays(key: string, days: number): string {
  const date = new Date(key + 'T12:00:00Z')
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

// Find the first instant of a Cairo calendar day, including DST transitions
// where Cairo skips local midnight. No dependency on the device's timezone.
export function cairoDayStart(key: string): Date {
  const base = Date.parse(key + 'T00:00:00Z')
  let lo = base - 36 * 3600000
  let hi = base + 36 * 3600000
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2)
    if (cairoDateKey(new Date(mid)) < key) lo = mid + 1
    else hi = mid
  }
  return new Date(lo)
}

export function scheduleWindow(offset = 0, now = new Date(), length = 7) {
  const first = addDays(cairoDateKey(now), offset * 7)
  const days = Array.from({ length }, (_, i) => addDays(first, i))
  const start = offset === 0 ? now : cairoDayStart(first)
  return { days, start, end: cairoDayStart(addDays(first, length)) }
}

export function dayLabel(key: string, locale = 'en-US', options: Intl.DateTimeFormatOptions = { weekday: 'short' }) {
  return new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' }).format(new Date(key + 'T12:00:00Z'))
}

export function classTime(value: Date | string, locale = 'en-US') {
  return new Intl.DateTimeFormat(locale, { timeZone: CAIRO_TIME_ZONE, hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date(value))
}

export type ActiveClass = {
  id: string
  name: string
  image_url: string | null
  duration_min: number | null
  emoji: string | null
}

export type ClassSession = {
  id: string
  start_time: string
  end_time: string
  max_capacity: number
  booked_count: number
  instructor_name: string | null
  class_type: { id: string; name: string; emoji: string | null }
}

export async function fetchActiveClassTypes(): Promise<ActiveClass[]> {
  if (!supabase) throw new Error('Class data unavailable')
  const { data, error } = await supabase
    .from('class_types')
    .select('id, name, image_url, duration_min, emoji')
    .eq('is_active', true)
    .order('name')
  if (error) throw error
  return (data ?? []) as ActiveClass[]
}

export async function fetchClassSessions(start: Date, end: Date): Promise<ClassSession[]> {
  if (!supabase) throw new Error('Schedule unavailable')
  const { data, error } = await supabase
    .from('class_sessions')
    .select('id, start_time, end_time, max_capacity, booked_count, instructor_name, class_type:class_types!inner(id, name, emoji)')
    .eq('class_type.is_active', true)
    .eq('is_cancelled', false)
    .gte('start_time', start.toISOString())
    .lt('start_time', end.toISOString())
    .order('start_time')
    .order('id')
  if (error) throw error
  return (data ?? []) as unknown as ClassSession[]
}

// Refresh after returning to the page, after local booking changes, and
// every 30 seconds while visible. Never overlap requests or set state after unmount.
export function watchClassData(refresh: (current: () => boolean) => Promise<void>) {
  let active = true
  let running = false
  const run = async () => {
    if (!active || running || document.visibilityState === 'hidden') return
    running = true
    try { await refresh(() => active) } finally { running = false }
  }
  const listener = () => { void run() }
  void run()
  const timer = window.setInterval(listener, 30000)
  window.addEventListener('focus', listener)
  window.addEventListener('booking-changed', listener)
  document.addEventListener('visibilitychange', listener)
  return () => {
    active = false
    window.clearInterval(timer)
    window.removeEventListener('focus', listener)
    window.removeEventListener('booking-changed', listener)
    document.removeEventListener('visibilitychange', listener)
  }
}
