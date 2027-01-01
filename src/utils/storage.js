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
  } catch { return false }
}

export function clearStorage () {
  try {
    Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).forEach(k => localStorage.removeItem(k))
  } catch { /* nothing to clear */ }
}

export function dumpStorage () {
  const out = {}
  try {
    Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).forEach(k => { out[k.slice(PREFIX.length)] = JSON.parse(localStorage.getItem(k)) })
  } catch { /* empty backup */ }
  return out
}
