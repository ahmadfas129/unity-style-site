'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { DEFAULT_LANGUAGE, LanguageCode } from './config'
import { getTranslations, TranslationKey } from './dictionary'

const STORAGE_KEY = 'xengine_lang'

type I18nContextValue = {
  lang: LanguageCode
  setLang: (lang: LanguageCode) => void
  t: (key: TranslationKey) => string
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>(DEFAULT_LANGUAGE)

  // Load initial language from localStorage on client
  useEffect(() => {
    if (typeof window === 'undefined') return
    const stored = window.localStorage.getItem(STORAGE_KEY) as LanguageCode | null
    if (stored) {
      // This is a one-time hydration of language preference from localStorage.
      // It is safe here, so we disable the lint rule complaining about setState in effects.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLangState(stored)
    }
  }, [])

  const setLang = (next: LanguageCode) => {
    setLangState(next)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, next)
    }
  }

  const translations = getTranslations(lang)

  const t = (key: TranslationKey) => translations[key] ?? key

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider')
  }
  return ctx
}
