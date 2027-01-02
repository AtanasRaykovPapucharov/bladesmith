import { defineRouter } from '#q-app'
import { createRouter, createMemoryHistory, createWebHashHistory, createWebHistory } from 'vue-router'
import { loadChapter } from '@/data/chapters/load'
import routes from './routes'

const base = import.meta.env.BASE_URL
function makeHistory () {
  // Inside a sandboxed frame (embedded preview) the address bar is not ours: keep history in memory.
  if (__EMBEDDED__) return createMemoryHistory()
  if (__HASH_ROUTER__) return createWebHashHistory(base)
  // Bookmarks made while the app still used /#/addresses keep working.
  if (location.hash.startsWith('#/')) history.replaceState(null, '', base.replace(/\/$/, '') + location.hash.slice(1))
  return createWebHistory(base)
}

export default defineRouter(() => {
  const router = createRouter({
    routes,
    history: makeHistory(),
    scrollBehavior: (to, from, saved) => saved || (to.path === from.path ? false : { left: 0, top: 0 })
  })
  // The reader opens with the chapter text already in hand.
  router.beforeResolve(async (to) => { if (to.name === 'read') await loadChapter(to.params.id) })
  return router
})
