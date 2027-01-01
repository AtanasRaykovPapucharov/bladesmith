import { defineStore } from 'pinia'

export const useQuizStore = defineStore('quiz', {
  state: () => ({ best: {}, played: 0, answered: 0, correct: 0, perfect: 0, streak: 0, bestStreak: 0, history: [] }),
  getters: {
    accuracy: (s) => s.answered ? Math.round(s.correct / s.answered * 100) : 0,
    bestFor: (s) => (key) => s.best[key] || 0
  },
  actions: {
    answer (ok) {
      this.answered++
      if (ok) { this.correct++; this.streak++; this.bestStreak = Math.max(this.bestStreak, this.streak) } else this.streak = 0
    },
    /** Returns true when the result is a new personal best. */
    finish (key, points, right, total) {
      this.played++
      if (right === total) this.perfect++
      this.history.unshift({ key, points, right, total, at: new Date().toISOString() })
      this.history = this.history.slice(0, 30)
      const record = points > (this.best[key] || 0)
      if (record) this.best[key] = points
      return record
    }
  },
  persist: ['best', 'played', 'answered', 'correct', 'perfect', 'bestStreak', 'history']
})
