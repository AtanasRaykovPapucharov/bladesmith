import { defineBoot } from '#q-app'
import { i18n, loadMessages, startLocale } from '@/i18n'

export default defineBoot(async ({ app }) => {
  await loadMessages(startLocale)
  app.use(i18n)
})
