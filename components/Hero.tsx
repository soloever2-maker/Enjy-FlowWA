'use client'

import Mark from './Mark'
import Image from 'next/image'
import { useLang } from '@/lib/lang-context'
import { STATS } from '@/lib/site-config'
import BrandIcon, { type BrandIconName } from './BrandIcon'

// Years of experience, happy members, class styles
const STAT_ICONS: BrandIconName[] = ['balance', 'women-community', 'yoga']

export default function Hero() {
  const { lang, t } = useLang()

  return (
    <section id="top" className="bg-cream pt-14 md:pt-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 pt-8 sm:px-8 lg:grid-cols-[5fr_7fr] md:gap-12 md:pt-12 lg:gap-16">
        <div className="md:py-8">
          <p className="eyebrow mb-4 text-sage-deep">{t('hero.eyebrow')}</p>
          <h1 className="font-display studio-title">
            {t('hero.title.1')}{' '}
            <em className={lang === 'en' ? 'text-terracotta-deep italic' : 'text-terracotta-deep not-italic'}>
              {t('hero.title.2')}
            </em>{' '}
            {t('hero.title.3')}
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-ink-muted md:text-lg">
            {t('hero.sub')}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-8">
            <a href="/classes" className="btn-primary px-7 py-4">{t('hero.cta.secondary')}</a>
            <a href="/classes#schedule" className="underline underline-offset-8 py-3">{lang==='ar'?'جدول الأسبوع':'Weekly schedule'}</a>
          </div>
        </div>
        <div className="studio-photo">
          <Image src="/hero-beach.jpg" alt={lang === 'en' ? 'A woman practising a standing side stretch in a sunlit studio' : 'سيدة تمارس تمرين تمدد جانبي في الاستوديو'}
            width={1376} height={768} priority sizes="(min-width: 1024px) 58vw, 100vw"
            className="h-auto w-full" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <nav className="studio-paths">
          {[
           ['/classes','Classes','الحصص','Compare styles, levels and duration','قارني الأنواع والمستويات والمدة'],
           ['/classes#schedule','Schedule','الجدول','Find a time and book','اختاري موعد واحجزي'],
           ['/retreats','Retreats','الريتريتس','Explore retreats with Enjy','اكتشفي الرحلات مع إنجي']
          ].map(([url,en,ar,detail,arabic],i)=><a href={url} key={url}>
            <Mark i={i}/><span><strong className="font-display">{lang==='ar'?ar:en}</strong>{lang==='ar'?arabic:detail}</span><span aria-hidden="true">{lang==='ar'?'↖':'↗'}</span>
          </a>)}
        </nav>
        <div className="mt-4 flex flex-wrap items-end justify-center gap-x-10 md:gap-x-14 gap-y-4 pt-5 pb-10">
          {STATS.map((s, i) => (
            <div key={s.en} className="flex items-center gap-2 md:gap-3">
              <BrandIcon name={STAT_ICONS[i] ?? 'balance'} className="w-7 h-7 md:w-9 md:h-9" />
              <span className="font-display font-bold text-2xl md:text-4xl text-ink">
                {s.value}
              </span>
              <span className="eyebrow text-ink-muted text-[0.6rem] md:text-[0.72rem]">
                {lang === 'ar' ? s.ar : s.en}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
