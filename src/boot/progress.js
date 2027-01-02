import { defineBoot } from '#q-app'
import { Notify } from 'quasar'
import { flushStorage } from '@/utils/storage'
import { i18n } from '@/i18n'
import { whenIdle } from '@/utils/idle'

export default defineBoot(() => {
  // Achievements need data from every module. Start them when the browser has nothing better to do.
  whenIdle().then(() => import('@/services/progress')).then(m => m.startProgress()).catch(() => {})

  // After a new deployment an open tab may ask for files that no longer exist: reload it once.
  window.addEventListener('vite:preloadError', (e) => {
    const last = Number(sessionStorage.getItem('bladesmith:reloaded') || 0)
    if (Date.now() - last < 60000) return
    e.preventDefault(); sessionStorage.setItem('bladesmith:reloaded', Date.now()); flushStorage(); window.location.reload()
  })

  let told = false
  window.addEventListener('bladesmith:storage-full', () => {
    if (told) return
    told = true; Notify.create({ message: i18n.global.t('common.storageFull'), timeout: 9000 })
  })
})
