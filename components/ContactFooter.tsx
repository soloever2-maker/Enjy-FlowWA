'use client'

import Image from 'next/image'
import { MessageCircle, Instagram } from 'lucide-react'
import BrandIcon from './BrandIcon'
import { useLang } from '@/lib/lang-context'
import {
  WHATSAPP_URL,
  INSTAGRAM_URL,
  MAPS_URL,
  PRIVACY_URL,
} from '@/lib/site-config'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import FloatingBotanicals, { Daisy } from './FloatingBotanicals'

const CARDS = [
  {
    icon: MessageCircle,
    href: WHATSAPP_URL,
    titleKey: 'contact.whatsapp',
    subKey: 'contact.whatsapp.sub',
  },
  {
    icon: Instagram,
    href: INSTAGRAM_URL,
    titleKey: 'contact.instagram',
    subKey: 'contact.instagram.sub',
  },
  {
    icon: 'location',
    href: MAPS_URL,
    titleKey: 'contact.location',
    subKey: 'contact.location.sub',
  },
] as const

export function Contact() {
  const { t } = useLang()
  return (
    <section id="contact" className="relative overflow-hidden py-16 md:py-24 bg-cream">
      <FloatingBotanicals />
      <div className="relative z-10 max-w-6xl mx-auto px-5">
        <Reveal>
          <SectionHeading
            label={t('contact.label')}
            title={t('contact.title')}
          />
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {CARDS.map((c, i) => (
            <Reveal key={c.titleKey} delay={i * 100}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border-y hairline p-6 md:p-9 transition-colors hover:bg-sage-deep hover:border-sage-deep h-full"
              >
                {typeof c.icon === 'string' ? (
                  <span className="block text-sage-deep group-hover:text-sage mb-6 transition-colors">
                    <BrandIcon name="location" mode="mask" className="w-7 h-7" />
                  </span>
                ) : (
                  <c.icon className="w-6 h-6 text-sage-deep group-hover:text-sage mb-6 transition-colors" />
                )}
                <h3 className="font-display font-bold text-xl text-ink mb-2 transition-colors group-hover:text-cream">
                  {t(c.titleKey)}
                </h3>
                <p className="text-[0.85rem] text-ink-muted leading-relaxed transition-colors group-hover:text-cream/60">
                  {t(c.subKey)}
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="bg-cream-deep border-t border-ink/8 pt-14 pb-28 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5">
        <Image
          src="/align-with-enjy.svg"
          width={1070}
          height={1360}
          alt="Align with Enjy"
          className="mx-auto h-auto w-36 md:w-44"
        />

        <nav className="foot-links"><a href="/about">{t('nav.about')}</a><a href="/classes">{t('nav.classes')}</a><a href="/retreats">{t('nav.retreats')}</a><a href="/store">{t('nav.store')}</a><a href="/contact#faq">FAQ</a><a href="/contact">{t('nav.contact')}</a></nav>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-ink/8 pt-6 text-[0.8rem] text-ink-muted">
          <p>
            © {new Date().getFullYear()} Align with Enjy — {t('footer.rights')}
          </p>
          <a
            href={PRIVACY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-terracotta-deep transition-colors underline underline-offset-4"
          >
            {t('footer.privacy')}
          </a>
        </div>
      </div>
    </footer>
  )
}

export function WhatsAppFloat() {
  const { lang } = useLang()
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={lang === 'en' ? 'Chat with us on WhatsApp (opens in a new tab)' : 'تواصلي معنا على واتساب (يفتح في نافذة جديدة)'}
      className="fixed bottom-4 end-4 z-40 flex min-h-12 items-center gap-2 rounded-full border border-sage/40 bg-cream px-3 py-2 text-sage-deep shadow-lg transition-colors hover:bg-cream-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-deep"
    >
      <span className="block h-8 w-8" aria-hidden="true"><Daisy color="currentColor" /></span>
      <span className="text-sm font-medium">{lang === 'en' ? 'WhatsApp' : 'واتساب'}</span>
    </a>
  )
}
