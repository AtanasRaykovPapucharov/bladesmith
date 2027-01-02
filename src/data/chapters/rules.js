/** Does the reader meet a choice requirement? */
export function meets (need, { virtues, flags }) {
  if (!need) return true
  if (need.flag && !flags.includes(need.flag)) return false
  if (need.any && !need.any.some(f => flags.includes(f))) return false
  return ['eye', 'hand', 'memory'].every(k => !need[k] || virtues[k] >= need[k])
}
