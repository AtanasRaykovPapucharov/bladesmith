import { defineStore } from '#q-app'
import { createPinia } from 'pinia'
import { readStorage, queueStorage } from '@/utils/storage'

/** Persistence plugin: a store declares `persist: ['key', …]` and only those keys are saved. */
function persistPlugin ({ store, options }) {
  if (!options.persist) return
  const saved = readStorage(store.$id)
  if (saved) store.$patch((state) => { options.persist.forEach(k => { if (k in saved) state[k] = saved[k] }) })
  const snapshot = () => Object.fromEntries(options.persist.map(k => [k, store.$state[k]]))
  store.$subscribe(() => queueStorage(store.$id, snapshot), { detached: true, flush: 'sync' })
}

export default defineStore(() => {
  const pinia = createPinia()
  pinia.use(persistPlugin)
  return pinia
})
