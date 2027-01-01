import { defineStore } from 'pinia'
import { lessons, levels } from '@/data/academy'

export const useAcademyStore = defineStore('academy', {
  state: () => ({ done: {} }), // lessonId -> best score (0..1)
  getters: {
    lessons: () => lessons,
    levels: () => levels,
    byId: () => (id) => lessons.find(x => x.id === id),
    isDone: (s) => (id) => id in s.done,
    percent: (s) => Math.round(Object.keys(s.done).length / lessons.length * 100),
    levelPercent: (s) => (lv) => { const a = lessons.filter(x => x.level === lv); return Math.round(a.filter(x => x.id in s.done).length / a.length * 100) },
    /** A level opens once the previous one is at least 60 % complete. */
    isOpen () { return (lv) => lv === 1 || this.levelPercent(lv - 1) >= 60 },
    next: (s) => lessons.find(x => !(x.id in s.done)) || null
  },
  actions: {
    finish (id, score) { this.done[id] = Math.max(this.done[id] || 0, score) }
  },
  persist: ['done']
})
