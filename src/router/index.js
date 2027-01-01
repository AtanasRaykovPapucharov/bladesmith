import { defineRouter } from '#q-app'
import { createRouter, createMemoryHistory, createWebHashHistory } from 'vue-router'
import routes from './routes'

export default defineRouter(() => {
  // Inside a sandboxed frame (embedded preview) the address bar is not ours: keep history in memory.
  const embedded = __EMBEDDED__
  const router = createRouter({
    routes,
    history: embedded ? createMemoryHistory() : createWebHashHistory(import.meta.env.BASE_URL),
    scrollBehavior: (to, from, saved) => saved || (to.path === from.path ? false : { left: 0, top: 0 })
  })
  return router
})
