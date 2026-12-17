'use client'

// Photography-led class cards — an even two-column grid with
// duration + level badges. Every card has the same shape; when the
// number of classes is odd, the last card sits centered on its own row.
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight, Clock } from 'lucide-react'
import { useLang } from '@/lib/lang-context'
import { supabase } from '@/lib/supabase'
import {
  FALLBACK_CLASSES,
  CLASS_META,
  CLASS_IMAGES,
  CLASS_DETAILS,
  FALLBACK_CLASS_IMAGE,
  DEFAULT_CLASS_META,
  DEFAULT_CLASS_DETAILS,
  byClassName,
} from '@/lib/site-config'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import FloatingBotanicals from './FloatingBotanicals'

type ClassType = { name: string; image_url?: string | null }

export default function Classes({select}:{select?:(name:string)=>void} = {}) {
  const { lang, t } = useLang()
  const [classes, setClasses] = useState<ClassType[]>(FALLBACK_CLASSES)

  useEffect(() => {
    if (!supabase) return
    supabase
      .from('class_types')
      .select('name, image_url')
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) setClasses(data)
      })
  }, [])

  return (
    <section id="classes" className="relative overflow-hidden py-16 md:py-24 bg-cream">
      <FloatingBotanicals />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <Reveal>
          <SectionHeading
            label={t('classes.label')}
            title={t('classes.title')}
            sub={t('classes.sub')}
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {classes.map((c, i) => {
            const meta = byClassName(CLASS_META, c.name) ?? DEFAULT_CLASS_META
            const image = c.image_url?.startsWith("https://vofputaakaqijednnksf.supabase.co/storage/v1/object/public/media/class-images/") ? c.image_url : byClassName(CLASS_IMAGES, c.name) ?? FALLBACK_CLASS_IMAGE
            const details = byClassName(CLASS_DETAILS, c.name) ?? DEFAULT_CLASS_DETAILS
            const isLastOdd =
              classes.length % 2 === 1 && i === classes.length - 1

            return (
              <Reveal
                key={c.name}
                delay={(i % 2) * 100}
                className={
                  isLastOdd ? 'md:col-span-2 md:w-1/2 md:mx-auto md:px-[5px]' : ''
                }
              >
                <a
                  href="#schedule" onClick={()=>select?.(c.name)}
                  className="group relative block overflow-hidden border-b border-sage/30"
                >
                  {/* Photo — its own 3:2 box on mobile, the whole card from md up */}
                  <div className="relative aspect-[3/2]  overflow-hidden">
                    <Image
                      src={image}
                      onError={() => {
                        if (c.image_url === image) setClasses(rows => rows.map(row => row === c ? {...row,image_url:null} : row))
                      }}
                      alt={c.name}
                      fill
                      className="object-cover "
                      quality={90}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />

                    <div className="absolute inset-0 bg-sage-deep/0 group-hover:bg-sage-deep/10 transition-colors duration-500" aria-hidden />

                    {/* Top badges — duration + level */}
                    <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 bg-sage-deep/85 backdrop-blur-sm text-cream text-xs font-medium px-3 py-1.5 rounded-full">
                        <Clock className="w-3 h-3" />
                        {details.duration} {lang === 'ar' ? 'د' : 'min'}
                      </span>
                      <span className="bg-sage-soft/95 backdrop-blur-sm text-sage-deep text-xs font-medium px-3 py-1.5 rounded-full">
                        {lang === 'ar' ? details.level.ar : details.level.en}
                      </span>
                    </div>
                  </div>

                  {/* Text — under the photo on mobile, over its bottom from md up */}
                  <div className="relative py-6 flex flex-col gap-2">
                    <h3 className="font-display font-bold text-xl md:text-2xl lg:text-3xl text-ink leading-tight">
                      {c.name}
                    </h3>
                    <p className="text-ink-muted text-sm md:text-base leading-relaxed max-w-md">
                      {lang === 'ar' ? meta.ar : meta.en}
                    </p>
                    <span className="inline-flex items-center gap-1.5 eyebrow text-terracotta-deep mt-1 transition-colors">
                      {lang==='ar'?'شوفي المواعيد':'View times'}
                      <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
