'use client'

import { useLang } from '@/lib/lang-context'
import {
  STORE_PRODUCTS,
  WHATSAPP_URL,
  STORE_NOTIFY_MESSAGE_AR,
  STORE_NOTIFY_MESSAGE_EN,
} from '@/lib/site-config'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import FloatingBotanicals from './FloatingBotanicals'

export default function Store() {
  const { lang, t } = useLang()
  const notifyHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
    lang === 'ar' ? STORE_NOTIFY_MESSAGE_AR : STORE_NOTIFY_MESSAGE_EN
  )}`

  return (
    <section id="store" className="relative overflow-hidden py-16 md:py-24 bg-cream">
      <FloatingBotanicals />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <Reveal>
          <SectionHeading
            label={t('store.label')}
            title={t('store.title')}
            sub={t('store.sub')}
          />
        </Reveal>

        {/* Quiet index rows — the store speaks when it opens */}
        <div className="border-t hairline">
          {STORE_PRODUCTS.map((p, i) => (
            <Reveal key={p.icon} delay={i * 60}>
              <div className="flex flex-wrap items-center justify-between gap-3 py-6 border-b hairline">
                <h3 className="font-display font-bold text-2xl md:text-3xl text-sage-deep">
                  {lang === 'ar' ? p.ar : p.en}
                </h3>
                <span className="eyebrow text-terracotta-deep shrink-0">
                  {t('store.soon')}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <a
            href={notifyHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 btn-primary eyebrow px-9 py-4"
          >
            {t('store.notify')}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
