'use client'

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
          <h1 className="font-display text-4xl font-bold leading-tight text-ink lg:text-6xl">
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
            <a href="/#app" className="btn-primary eyebrow px-6 py-4">
              {t('hero.cta.primary')}
            </a>
            <a href="/classes" className="eyebrow border-b border-ink/40 py-2 text-ink hover:text-terracotta-deep">
              {t('hero.cta.secondary')}
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl bg-sage/20">
          <Image src="/hero-beach.jpg" alt={lang === 'en' ? 'A woman practising a standing side stretch in a sunlit studio' : 'سيدة تمارس تمرين تمدد جانبي في الاستوديو'}
            width={1376} height={768} priority sizes="(min-width: 1024px) 58vw, 100vw"
            className="h-auto w-full" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Stats */}
        <div className="mt-12 md:mt-16 flex flex-wrap items-end justify-center gap-x-10 md:gap-x-14 gap-y-4 border-t hairline pt-8 pb-6">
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
