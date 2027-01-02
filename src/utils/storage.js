// Safe localStorage access: private windows and sandboxed frames may throw.
const PREFIX = 'bladesmith:'

export function readStorage (key, fallback = null) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch { return fallback }
}

export function writeStorage (key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
    return true
  } catch (e) {
    if (e?.name === 'QuotaExceededError') window.dispatchEvent(new CustomEvent('bladesmith:storage-full'))
    return false
  }
}

// Writes are collected: one action may change a store many times, but it is saved once.
const queue = new Map(); let timer
export function flushStorage () {
  clearTimeout(timer)
  queue.forEach((read, key) => writeStorage(key, read())); queue.clear()
}
export function queueStorage (key, read) {
  queue.set(key, read); clearTimeout(timer); timer = setTimeout(flushStorage, 200)
}
window.addEventListener('pagehide', flushStorage)
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushStorage() })

export function clearStorage () {
  clearTimeout(timer); queue.clear()
  try {
    Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).forEach(k => localStorage.removeItem(k))
  } catch { /* nothing to clear */ }
}

export function dumpStorage () {
  flushStorage()
  const out = {}
  try {
    Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).forEach(k => { out[k.slice(PREFIX.length)] = JSON.parse(localStorage.getItem(k)) })
  } catch { /* empty backup */ }
  return out
}
