'use client'

// Navbar — clean desktop links + full-screen mobile overlay menu
// with floating botanical decorations and horizontal text logo.
// Mobile menu only mounts in DOM when open (no hidden fixed layers).
import { useEffect, useState, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Instagram, MessageCircle } from 'lucide-react'
import { useLang } from '@/lib/lang-context'
import { WHATSAPP_URL, INSTAGRAM_URL } from '@/lib/site-config'
import FloatingBotanicals from './FloatingBotanicals'
import { useWinterSeason } from './WinterSeason'

const NAV_LINKS = [
  { href: '/classes', key: 'nav.classes' },
  { href: '/retreats', key: 'nav.retreats' },
  { href: '/store', key: 'nav.store' },
  { href: '/about', key: 'nav.about' },
  { href: '/contact', key: 'nav.contact' },
] as const

function BrandLogo() {
  return (
    <Image
      src="/align-with-enjy.svg"
      alt="Align with Enjy"
      width={1070} priority
      height={1360}
      className="h-14 w-auto"
    />
  )
}

export default function Navbar() {
  const { lang, setLang, t } = useLang()
  const isWinter = useWinterSeason() !== null
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // Lock body scroll when menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = useCallback(() => setOpen(false), [])

  return (
    <>
      <header className="bloom-head">
        <FloatingBotanicals className="bloom-art" />
        <Link href="/" className={`bloom-logo${isWinter ? ' winter-logo' : ''}`}>
          <BrandLogo />
          {isWinter && (
            <Image
              src="/winter-hat.webp"
              alt=""
              aria-hidden="true"
              width={320}
              height={240}
              unoptimized
              className="winter-hat"
            />
          )}
        </Link>
        <button className="bloom-toggle" onClick={()=>setOpen(true)} aria-expanded={open} aria-label={lang==='ar'?'افتحي القائمة':'Open menu'}><Menu size={28}/></button>
        <button className="bloom-lang" onClick={()=>setLang(lang==='ar'?'en':'ar')} aria-label="Switch language">{lang==='ar'?'EN':'عربي'}</button>
      </header>

      {/* ── Full-screen mobile menu ───────────────────────────── */}
      {/* Only mounted in DOM when open — no hidden fixed layers */}
      {open && (
        <div
          className="leaf-menu fixed inset-0 z-[100] animate-menuFadeIn"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Cream background */}
          <div className="absolute inset-0 bg-cream" />

          {/* Floating botanicals — behind content */}
          <FloatingBotanicals className="z-0" />

          {/* Content — above botanicals */}
          <div className="relative z-10 max-w-2xl mx-auto h-full overflow-y-auto flex flex-col">
            {/* Top bar — logo + close */}
            <div className="flex items-center justify-between px-5 h-14">
              <Link href="/" onClick={close} className="flex-shrink-0">
                <BrandLogo />
              </Link>
              <button
                onClick={close}
                autoFocus className="p-3 text-ink hover:text-terracotta-deep transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Nav links — centered, large display font */}
            <div className="flex-1 flex flex-col justify-center px-8 py-5">
              <ul className="space-y-1">
                {NAV_LINKS.map((l, i) => (
                  <li
                    key={l.href}
                    className="animate-menuSlideUp"
                    style={{ animationDelay: `${i * 70 + 80}ms` }}
                  >
                    <Link
                      href={l.href}
                      onClick={close}
                      aria-current={pathname === l.href ? 'page' : undefined}
                      className="group flex items-center py-1"
                    >
                      <span className="hidden sm:block w-0 group-hover:w-10 h-px bg-terracotta transition-all duration-300 me-0 group-hover:me-4" />
                      <span
                        className={`font-display text-3xl sm:text-4xl font-bold group-hover:text-terracotta-deep transition-colors duration-300 ${
                          pathname === l.href ? 'text-terracotta-deep' : 'text-ink'
                        }`}
                      >
                        {t(l.key)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom — CTA + social + language */}
            <div
              className="px-8 pb-10 space-y-6 animate-menuSlideUp"
              style={{ animationDelay: `${NAV_LINKS.length * 70 + 180}ms` }}
            >
              <Link
                href="/#app"
                onClick={close}
                className="btn-primary w-full eyebrow py-4"
              >
                {t('nav.cta')}
              </Link>

              <div className="flex items-center justify-center gap-6">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-ink-muted hover:text-terracotta-deep transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                  <span className="text-xs tracking-wider uppercase font-semibold">Instagram</span>
                </a>

                <span className="w-px h-4 bg-ink/15" aria-hidden />

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-ink-muted hover:text-terracotta-deep transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-xs tracking-wider uppercase font-semibold">WhatsApp</span>
                </a>

                <span className="w-px h-4 bg-ink/15" aria-hidden />

                <button
                  onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
                  className="eyebrow text-ink-muted hover:text-terracotta-deep transition-colors px-1"
                  aria-label="Switch language"
                >
                  {lang === 'ar' ? 'EN' : 'عربي'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
