import { useI18n } from 'vue-i18n'

/**
 * Long-form content (story, articles, knives…) is stored next to its data as { bg, en }
 * pairs so both versions are edited together. `l()` resolves such a pair with the
 * active vue-i18n locale, so switching language updates interface and content at once.
 */
export function useContent () {
  const { t, locale } = useI18n({ useScope: 'global' })
  const l = (v) => (v && typeof v === 'object' && 'bg' in v) ? (v[locale.value] ?? v.bg) : (v ?? '')
  const date = (iso) => iso ? new Intl.DateTimeFormat(locale.value === 'bg' ? 'bg-BG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso.length === 10 ? iso + 'T12:00' : iso)) : ''
  const num = (n, o) => new Intl.NumberFormat(locale.value === 'bg' ? 'bg-BG' : 'en-GB', o).format(n)
  const money = (n, currency = 'EUR') => num(n, { style: 'currency', currency, maximumFractionDigits: 0 })
  return { t, l, locale, date, num, money }
}
