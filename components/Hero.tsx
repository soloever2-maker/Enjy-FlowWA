'use client'

import { useEffect, useState } from 'react'
import { fetchActiveClassTypes, watchClassData } from '@/lib/class-data'
import Mark from './Mark'
import Credentials from './Credentials'
import Image from 'next/image'
import { useLang } from '@/lib/lang-context'
import { STATS, ENJY_PHOTO } from '@/lib/site-config'
import BrandIcon, { type BrandIconName } from './BrandIcon'

// Years of experience, happy members, class styles
const STAT_ICONS: BrandIconName[] = ['balance', 'women-community', 'yoga']

export default function Hero() {
  const { lang, t } = useLang()

  const [classCount, setClassCount] = useState<number | null>(null)
  useEffect(() => watchClassData(async current => {
    try { const rows = await fetchActiveClassTypes(); if (current()) setClassCount(rows.length) }
    catch { if (current()) setClassCount(null) }
  }), [])
  const ar=lang==='ar'
  return <section id="top">
    <div className="cover">
      <Image src="/hero-beach.jpg" width={1376} height={768} priority sizes="100vw" alt={ar?'تمرين تمدد في الاستوديو':'Side stretch in the studio'}/>
      <div className="cover-copy">
        <p className="eyebrow">{t('hero.eyebrow')}</p>
        <h1 className="font-display">{ar?'يوجا وحركة':'Yoga & movement'}<br/><em>{ar?'مع إنجي':'with Enjy'}</em></h1>
        <p>{ar?'من اليوجا الهادية لتمارين القوة، اختاري الحصة اللي تناسبك النهارده.':'From gentle yoga to strength training, choose a class that fits your day.'}</p>
        <div className="actions"><a href="/classes">{t('hero.cta.secondary')}</a><a href="/classes#schedule">{ar?'جدول الأسبوع':'Weekly schedule'}</a></div>
      </div>
    </div>
    <div className="numbers">
    {STATS.map((s, i) => (i === 2 && classCount === null ? null : (
            <div key={s.en} className="flex items-center gap-2 md:gap-3">
              <BrandIcon name={STAT_ICONS[i] ?? 'balance'} className="w-7 h-7 md:w-9 md:h-9" />
              <span className="font-display font-bold text-2xl md:text-4xl text-ink">
                {i === 2 ? classCount : s.value}
              </span>
              <span className="eyebrow text-ink-muted text-[0.6rem] md:text-[0.72rem]">
                {lang === 'ar' ? s.ar : s.en}
              </span>
            </div>
          )))}

    </div>
    <div className="story">
      {ENJY_PHOTO && <div className="portrait"><Image src={ENJY_PHOTO} alt="Enjy Gebril" width={620} height={800} sizes="(min-width:800px) 38vw,90vw" /></div>}
      <div><EnjyBloom/><h2 className="font-display">{ar?'اتعرّفي على إنجي جبريل':'Meet Enjy Gebril'}</h2><Credentials compact/><p>{t('about.bio.1')}</p><a href="/about">{ar?'قصتها والاستوديو':'Her story and the studio'} ↗</a></div>
    </div>
    <div className="field">
      <div><Mark i={2}/><h2 className="font-display">{ar?'يوجا على الشاطئ':'Practice by the water'}</h2><p>{ar?'افردي المات على الرمل، خدي نفس، واتحرّكي مع المجموعة على إيقاعك.':'Roll out a mat on the sand. Take a breath, move with the group and find your own pace.'}</p><a href="/retreats">{t('nav.retreats')} ↗</a></div>
      <div className="practice-frame">
        <video controls muted playsInline loop preload="metadata" src="/practice.mp4#t=0.1" aria-label={ar?'تمرين يوجا جماعي على الشاطئ بدون صوت':'Silent beach yoga practice with the group'}/>
      </div>
    </div>
  </section>
}
function EnjyBloom(){
  return (
    <svg aria-hidden="true" width="84" height="98" viewBox="0 0 84 98"
      fill="none" stroke="#496451" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M42 40C36 57 50 72 40 94"/>
      <path fill="#dce4d7" d="M43 80C29 79 16 70 13 58C28 58 40 65 43 80ZM43 70C47 55 61 51 73 52C69 63 56 71 43 70Z"/>
      <path d="M43 80Q34 69 23 64M43 70Q52 61 63 57"/>
      {[0,60,120,180,240,300].map(angle=>(
        <path key={angle} transform={'rotate('+angle+' 42 32)'}
          fill="#fffaf1" d="M42 26C37 21 32 14 35 7C38 1 46 1 49 7C52 14 47 21 42 26Z"/>
      ))}
      <circle cx="42" cy="32" r="6.5" fill="#da976e" stroke="#995737"/>
    </svg>
  )
}
