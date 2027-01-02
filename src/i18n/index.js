import { createI18n } from 'vue-i18n'
import { readStorage } from '@/utils/storage'

const files = { bg: () => import('./bg'), en: () => import('./en') }
export const startLocale = readStorage('app')?.lang === 'en' ? 'en' : 'bg'
export const i18n = createI18n({ legacy: false, locale: startLocale, messages: {} })

/** Loads one interface language. Both files have identical keys (npm run test:content), so no fallback is needed. */
export async function loadMessages (lang) {
  if (!i18n.global.availableLocales.includes(lang)) i18n.global.setLocaleMessage(lang, (await files[lang]()).default)
}
