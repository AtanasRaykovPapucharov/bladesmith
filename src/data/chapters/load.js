import { shallowReactive } from 'vue'

const files = import.meta.glob('./ch[0-9]*.js', { import: 'default' })
const ready = shallowReactive({})

/** Fetches the full text of one chapter. The router waits for it before opening the reader. */
export async function loadChapter (id) {
  const get = files[`./${id}.js`]
  if (get && !ready[id]) ready[id] = await get()
  return ready[id] || null
}
export const loadedChapter = (id) => ready[id] || null
