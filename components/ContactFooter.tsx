'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { MessageCircle, Instagram, Facebook, MapPin } from 'lucide-react'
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
  const ar = lang === 'ar'
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const links = [
    { label: ar ? 'واتساب' : 'WhatsApp', href: WHATSAPP_URL, Icon: MessageCircle },
    { label: ar ? 'إنستجرام' : 'Instagram', href: INSTAGRAM_URL, Icon: Instagram },
    { label: ar ? 'فيسبوك' : 'Facebook', href: 'https://www.facebook.com/share/19i6depYDm/', Icon: Facebook },
    { label: ar ? 'خرائط جوجل' : 'Google Maps', href: MAPS_URL, Icon: MapPin },
  ]

  useEffect(() => {
    if (!open) return
    function outside(e: Event) {
      if (e.target instanceof Node && !root.current?.contains(e.target)) setOpen(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  const label = ar ? 'طرق التواصل' : 'Social links'
  return (
    <div className="social-flower" ref={root}>
      <button type="button" ref={trigger} aria-label={label} aria-expanded={open}
        aria-controls="studio-social" onClick={() => setOpen(v => !v)}>
        <span aria-hidden="true"><Daisy color="currentColor" /></span>
      </button>
      <nav id="studio-social" aria-label={label} hidden={!open}>
        {links.map(({ label, href, Icon }) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer"
            onClick={() => setOpen(false)}>
            <Icon size={20} aria-hidden="true" />{label}
          </a>
        ))}
      </nav>
    </div>
  )
}
