import { DEFAULT_LANGUAGE, LanguageCode } from './config'

type TranslationKey =
  | 'brand'
  | 'nav.products'
  | 'nav.solutions'
  | 'nav.learn'
  | 'nav.community'
  | 'nav.pricing'
  | 'nav.admin'
  | 'auth.signInSubtitle'
  | 'auth.signUpSubtitle'

// For now most languages reuse the English copy.
const base: Record<TranslationKey, string> = {
  brand: 'xengine',
  'nav.products': 'Products',
  'nav.solutions': 'Solutions',
  'nav.learn': 'Learn',
  'nav.community': 'Community',
  'nav.pricing': 'Pricing',
  'nav.admin': 'Admin',
  'auth.signInSubtitle': 'Welcome back! Sign in to your xengine account',
  'auth.signUpSubtitle': 'Start building with xengine tools and resources',
}

export const DICTIONARY: Record<LanguageCode, Record<TranslationKey, string>> = {
  en: base,
  es: {
    ...base,
    'nav.products': 'Productos',
    'nav.solutions': 'Soluciones',
    'nav.learn': 'Aprender',
    'nav.community': 'Comunidad',
    'nav.pricing': 'Precios',
  },
  fr: {
    ...base,
    'nav.products': 'Produits',
    'nav.solutions': 'Solutions',
    'nav.learn': 'Apprendre',
    'nav.community': 'Communauté',
    'nav.pricing': 'Tarifs',
  },
  de: base,
  it: base,
  pt: base,
  ru: base,
  tr: base,
  ar: base,
  zh: base,
  ja: base,
  ko: base,
  hi: base,
  bn: base,
  id: base,
  vi: base,
  pl: base,
  nl: base,
  sv: base,
  fa: base,
}

export function getTranslations(lang: LanguageCode) {
  return DICTIONARY[lang] || DICTIONARY[DEFAULT_LANGUAGE]
}

export type { TranslationKey }
