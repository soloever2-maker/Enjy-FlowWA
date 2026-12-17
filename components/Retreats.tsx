'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { useLang } from '@/lib/lang-context'
import { supabase } from '@/lib/supabase'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import FloatingBotanicals from './FloatingBotanicals'

type Retreat = {
  id: string
  title: string
  description: string
  location: string
  date: string
  end_date: string | null
  price: number | null
  capacity: number | null
  cover_image: string | null
}

export default function Retreats() {
  const { lang, t } = useLang()
  const [retreats, setRetreats] = useState<Retreat[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!supabase) return setLoaded(true)
    supabase
      .from('retreats')
      .select(
        'id, title, description, location, date, end_date, price, capacity, cover_image'
      )
      .eq('status', 'published')
      .gte('date', new Date().toISOString())
      .order('date', { ascending: true })
      .then(({ data }) => {
        if (data) setRetreats(data)
        setLoaded(true)
      })
  }, [])

  const fmtDate = (start: string, end: string | null) => {
    const locale = lang === 'ar' ? 'ar-EG' : 'en-GB'
    const opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' }
    const s = new Date(start).toLocaleDateString(locale, opts)
    if (!end) return s
    const e = new Date(end).toLocaleDateString(locale, { ...opts, year: 'numeric' })
    return `${s} – ${e}`
  }

  return (
    <section id="retreats" className="bg-cream">
      <header className="chapter">
        <div><p className="eyebrow">{t('retreats.label')}</p>
          <h1 className="font-display">{t('retreats.title')}</h1>
          <p>{t('retreats.sub')}</p><a href="#trips">{lang==='ar'?'الرحلات القادمة':'Upcoming retreats'} ↓</a>
        </div>
        <Image src="/journal/seaside.jpg" width={1536} height={1152} priority alt={lang==="ar"?"المجموعة على البحر":"Retreat group by the sea"} />
      </header>
      <div id="trips" className="relative overflow-hidden">
      <FloatingBotanicals />
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24">
        {loaded && retreats.length === 0 && (
          // Quiet empty state — one hairline row, no fake data
          <Reveal>
            <p className="border-t border-b hairline py-10 text-center text-ink-muted eyebrow">
              {t('retreats.empty')}
            </p>
          </Reveal>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {retreats.map((r, i) => (
            <Reveal key={r.id} delay={i * 90}>
              <article className="group">
                <a href="/#app" className="block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-card mb-6">
                    <Image
                      src={r.cover_image || '/retreat-aswan.jpg'}
                      alt={r.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <p className="eyebrow text-terracotta-deep mb-3">
                    {r.location} · {fmtDate(r.date, r.end_date)}
                  </p>
                  <h3 className="font-display font-bold text-2xl md:text-3xl text-ink mb-3 transition-colors group-hover:text-terracotta-deep">
                    {r.title}
                  </h3>
                  {r.description && (
                    <p className="text-sm md:text-base text-ink-muted leading-relaxed line-clamp-2 mb-4">
                      {r.description}
                    </p>
                  )}
                  <div className="flex items-center justify-between border-t hairline pt-4">
                    {r.price != null ? (
                      <span className="font-display font-bold text-lg text-ink">
                        {r.price.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')}{' '}
                        <span className="text-xs font-body font-medium text-ink-muted">
                          {t('retreats.egp')}
                        </span>
                      </span>
                    ) : (
                      <span />
                    )}
                    <span className="eyebrow text-ink-muted group-hover:text-terracotta-deep transition-colors">
                      {t('retreats.details')}
                    </span>
                  </div>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      </div>
      <div className="max-w-6xl mx-auto px-5 pb-20 text-sage-deep">
        <h2 className="font-display text-center text-4xl mb-9">{lang==='ar'?'لحظات من رحلاتنا':'Moments from past retreats'}</h2>
        <div className="grid grid-cols-2 gap-3 md:gap-6">
          {([
            ['riverside','Yoga by the river','يوجا على ضفة النهر',1536,691],
            ['mountains','On the mountain trail','على درب الجبل',1536,1152],
            ['terrace','Together on the terrace','لقطة جماعية على التراس',1536,1152],
          ] as const).map(([id,en,ar,w,h])=><a key={id} href={'/journal/'+id+'.jpg'} className={id==='riverside'?'col-span-2':''}>
            <Image src={'/journal/'+id+'.jpg'} width={w} height={h} sizes={id==='riverside'?'100vw':'50vw'} alt={lang==='ar'?ar:en} className="w-full h-auto"/>
          </a>)}
        </div>
        <div className="mt-3 md:mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-6">
          {[['palms','Under the palms','تحت النخيل'],['circle','A circle by the sea','حلقة على البحر'],['garden','In the garden','في الحديقة']].map(([id,en,ar])=><a key={id} href={'/journal/'+id+'.jpg'}>
            <Image src={'/journal/'+id+'.jpg'} width={1152} height={1536} sizes="(max-width:640px) 95vw,33vw" alt={lang==='ar'?ar:en} className="w-full h-auto"/>
          </a>)}
        </div>
      </div>
    </section>
  )
}
