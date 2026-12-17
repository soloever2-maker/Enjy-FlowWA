'use client'

// Language provider: English default, persisted in localStorage
// ('align-lang'), flips <html> dir/lang for full RTL/LTR support.
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { DICT, DictKey, Lang } from './i18n'

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: DictKey) => string }

const LangContext = createContext<Ctx>({
  lang: 'en',
  setLang: () => {},
  t: (k) => DICT[k].en,
})

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    let saved: string | null = null
    try { saved = localStorage.getItem('align-lang') } catch { /* Use English when storage is unavailable. */ }
    if (saved === 'en' || saved === 'ar') setLangState(saved)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])

  const setLang = (l: Lang) => {
    setLangState(l)
    try { localStorage.setItem('align-lang', l) } catch { /* The current selection still works without persistence. */ }
  }

  const t = (k: DictKey) => DICT[k][lang]

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
