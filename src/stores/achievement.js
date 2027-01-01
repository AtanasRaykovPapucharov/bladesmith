import { defineStore } from 'pinia'
import { achievements, ranks } from '@/data/achievements'
import { useBookStore } from './book'
import { useAcademyStore } from './academy'
import { useQuizStore } from './quiz'
import { useCollectionStore } from './collection'
import { useJournalStore } from './journal'
import { useUserStore } from './user'
import { useKnivesStore } from './knives'

const context = () => ({ book: useBookStore(), academy: useAcademyStore(), quiz: useQuizStore(), collection: useCollectionStore(), journal: useJournalStore(), user: useUserStore(), knives: useKnivesStore() })

export const useAchievementStore = defineStore('achievement', {
  state: () => ({ unlocked: {} }), // id -> ISO date
  getters: {
    list: (s) => achievements.map(a => ({ ...a, date: s.unlocked[a.id] || null })),
    count: (s) => Object.keys(s.unlocked).length,
    recent: (s) => achievements.filter(a => s.unlocked[a.id]).sort((a, b) => s.unlocked[b.id].localeCompare(s.unlocked[a.id])),
    /** XP is computed from real progress, never stored, so it cannot drift. */
    xp (s) {
      const c = context()
      return c.book.done.length * 120 + c.book.found.length * 15 + Object.keys(c.academy.done).length * 60 +
        c.quiz.correct * 4 + c.user.seen.articles.length * 8 + c.user.seen.knives.length * 4 + c.user.seen.exhibits.length * 4 +
        c.collection.own.length * 20 + c.journal.own.length * 15 +
        achievements.reduce((a, x) => a + (s.unlocked[x.id] ? x.xp : 0), 0)
    },
    rank () {
      let i = 0
      while (i + 1 < ranks.length && this.xp >= ranks[i + 1].xp) i++
      const cur = ranks[i]; const next = ranks[i + 1] || null
      return { index: i, ...cur, next, progress: next ? (this.xp - cur.xp) / (next.xp - cur.xp) : 1 }
    }
  },
  actions: {
    /** Checks every locked achievement against the current state and returns the new ones. */
    evaluate () {
      const c = context(); const fresh = []
      for (const a of achievements) {
        if (!this.unlocked[a.id] && a.test(c)) { this.unlocked[a.id] = new Date().toISOString(); fresh.push(a) }
      }
      return fresh
    }
  },
  persist: ['unlocked']
})
