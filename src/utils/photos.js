// User photographs live in IndexedDB (localStorage is limited to ~5 MB).
// Stores keep only photo ids. If IndexedDB is unavailable, photos last for the session.
import { ref, watchEffect } from 'vue'

const memory = new Map()
let dbPromise

function open () {
  dbPromise ||= new Promise((resolve) => {
    try {
      const req = indexedDB.open('bladesmith-photos', 1)
      req.onupgradeneeded = () => req.result.createObjectStore('photos')
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => resolve(null)
    } catch { resolve(null) }
  })
  return dbPromise
}

async function run (mode, fn) {
  const db = await open()
  if (!db) return undefined
  return new Promise((resolve) => {
    const tx = db.transaction('photos', mode)
    const req = fn(tx.objectStore('photos'))
    tx.oncomplete = () => resolve(req?.result)
    tx.onerror = () => resolve(undefined)
  })
}

export async function getPhoto (id) {
  if (memory.has(id)) return memory.get(id)
  const v = await run('readonly', s => s.get(id))
  if (v) memory.set(id, v)
  return v
}

export async function putPhoto (dataUrl, id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7)) {
  memory.set(id, dataUrl)
  await run('readwrite', s => s.put(dataUrl, id))
  return id
}

export async function removePhotos (ids = []) {
  ids.forEach(id => memory.delete(id))
  await run('readwrite', s => { ids.forEach(id => s.delete(id)) })
}

export async function clearPhotos () { memory.clear(); await run('readwrite', s => s.clear()) }

/** Downscales an image file so that a large collection stays light. */
export function fileToDataUrl (file, max = 1400) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) return reject(new Error('type'))
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url)
      resolve(c.toDataURL('image/jpeg', 0.82))
    }
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('decode')) }
    img.src = url
  })
}

/** Reactive photo source for a photo id getter. */
export function usePhoto (getId) {
  const src = ref('')
  watchEffect(async () => {
    const id = getId()
    src.value = ''
    if (id) { const v = await getPhoto(id); if (getId() === id) src.value = v || '' }
  })
  return src
}
