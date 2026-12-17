'use client'

// Weekly schedule preview — clean editorial table.
// Shows the real upcoming classes from the app (next 7 days, Cairo time).
// Each class opens that class in the app, where it can be booked.
// Only display live sessions.
import { useEffect, useState } from 'react'
import { ArrowUpRight, Clock } from 'lucide-react'
import { useLang } from '@/lib/lang-context'
import { supabase } from '@/lib/supabase'
import {

  CLASS_META,
  DEFAULT_CLASS_META,
  APP_WEB_URL,
  byClassName,
} from '@/lib/site-config'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import FloatingBotanicals from './FloatingBotanicals'

const TIME_ZONE = 'Africa/Cairo'

type DayClass = { time: string; name: string; href?: string }
type ScheduleDay = { key: string; day: { ar: string; en: string }; classes: DayClass[] }

type SessionRow = {
  id: string
  start_time: string
  class_type: { name: string } | { name: string }[] | null
}

function groupByDay(rows: SessionRow[]): ScheduleDay[] {
  const dayKey = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit' })
  const dayEn = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, weekday: 'long' })
  const dayAr = new Intl.DateTimeFormat('ar-EG', { timeZone: TIME_ZONE, weekday: 'long' })
  const time = new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, hour: 'numeric', minute: '2-digit', hour12: true })

  const days: ScheduleDay[] = []
  for (const row of rows) {
    const type = Array.isArray(row.class_type) ? row.class_type[0] : row.class_type
    if (!type?.name) continue
    const start = new Date(row.start_time)
    const key = dayKey.format(start)
    let day = days.find((d) => d.key === key)
    if (!day) {
      day = { key, day: { ar: dayAr.format(start), en: dayEn.format(start) }, classes: [] }
      days.push(day)
    }
    day.classes.push({
      time: time.format(start),
      name: type.name,
      href: `${APP_WEB_URL}/class?id=${row.id}`,
    })
  }
  return days
}

export default function SchedulePreview({choice='',reset}:{choice?:string;reset?:()=>void}={}) {
  const { lang, t } = useLang()
  const [source,setDays]=useState<ScheduleDay[]>([])
  const [loading,setLoading]=useState(Boolean(supabase))
  const days=choice?source.map(d=>({...d,classes:d.classes.filter(c=>c.name.trim().toLowerCase()===choice.trim().toLowerCase())})).filter(d=>d.classes.length):source
  const ar=lang==='ar'

  useEffect(() => {
    if (!supabase) return
    const now = new Date()
    const weekAhead = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
    supabase
      .from('class_sessions')
      .select('id, start_time, class_type:class_types(name)')
      .eq('is_cancelled', false)
      .gte('start_time', now.toISOString())
      .lt('start_time', weekAhead.toISOString())
      .order('start_time', { ascending: true })
      .then(({ data, error }) => {
        setLoading(false)
        if (error || !data || data.length === 0) return
        const live = groupByDay(data as SessionRow[])
        if (live.length > 0) setDays(live)
      })
  }, [])

  return (
    <section id="schedule" tabIndex={-1} className="relative overflow-hidden py-16 md:py-24 bg-cream">
      <FloatingBotanicals mirror />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <Reveal>
          <SectionHeading
            label={t('schedule.label')}
            title={t('schedule.title')}
            sub={t('schedule.sub')}
          />
        </Reveal>

        <div className="text-center pb-6" aria-live="polite">
          {choice && <p className="text-xl mb-3"><bdi>{choice}</bdi> · <button className="underline" onClick={reset}>{ar?'كل الحصص':'Show all classes'}</button></p>}
          {loading ? (ar?'بنحمّل المواعيد…':'Loading sessions…') : !days.length ? (ar?'مفيش مواعيد ظاهرة هنا. راجعي الجدول الكامل في التطبيق.':'No times to show here. Check the full schedule in the app.') : (ar?'بتوقيت القاهرة · اختاري موعد للحجز':'Cairo time · Select a session to book')}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1 border-t hairline">
          {days.map((day, di) => (
            <Reveal key={day.key} delay={di * 60}>
              <div className="py-7 border-b hairline">
                {/* Day name */}
                <h3 className="font-display font-bold text-lg md:text-xl text-ink mb-4">
                  {lang === 'ar' ? day.day.ar : day.day.en}
                </h3>

                {/* Classes */}
                <div className="space-y-3">
                  {day.classes.map((cls, ci) => {
                    const meta = byClassName(CLASS_META, cls.name) ?? DEFAULT_CLASS_META
                    return (
                      <a
                        key={ci}
                        href={cls.href}
                        target={cls.href ? '_blank' : undefined}
                        rel={cls.href ? 'noopener noreferrer' : undefined}
                        className="flex items-start gap-3 group/cls py-3 hover:underline"
                      >
                        {/* Time */}
                        <span className="flex items-center gap-1.5 text-ink-muted text-xs font-medium tabular-nums min-w-[72px] pt-0.5">
                          <Clock className="w-3 h-3" />
                          {cls.time}
                        </span>

                        {/* Class info */}
                        <div className="flex-1 min-w-0">
                          <p className="text-ink font-medium text-sm">
                            {cls.name}
                          </p>
                          <p className="text-ink-muted text-xs leading-relaxed mt-0.5 truncate">
                            {lang === 'ar' ? meta.ar : meta.en}
                          </p>
                        </div>
                      </a>
                    )
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* CTA */}
        <Reveal delay={400}>
          <div className="mt-12 flex justify-center">
            <a
              href={`${APP_WEB_URL}/schedule`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 eyebrow text-terracotta-deep border-b border-terracotta-deep/40 pb-2 hover:border-terracotta-deep transition-colors"
            >
              {t('schedule.cta')}
              <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
