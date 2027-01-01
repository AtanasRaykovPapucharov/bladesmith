import { defineBoot } from '#q-app'
import { createI18n } from 'vue-i18n'
import messages from '@/i18n'
import { readStorage } from '@/utils/storage'

export const i18n = createI18n({
  legacy: false,
  locale: readStorage('app')?.lang || 'bg',
  fallbackLocale: 'bg',
  messages
})

export default defineBoot(({ app }) => { app.use(i18n) })
