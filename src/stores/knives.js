import { defineStore } from 'pinia'
import { knives, categories } from '@/data/knives'

export const useKnivesStore = defineStore('knives', {
  state: () => ({ favourites: [], compare: ['karakulak', 'puukko'] }),
  getters: {
    all: () => knives,
    categories: () => categories,
    byId: () => (id) => knives.find(k => k.id === id),
    isFavourite: (s) => (id) => s.favourites.includes(id),
    compared: (s) => s.compare.map(id => knives.find(k => k.id === id)).filter(Boolean)
  },
  actions: {
    toggleFavourite (id) { const i = this.favourites.indexOf(id); i < 0 ? this.favourites.push(id) : this.favourites.splice(i, 1) },
    /** Returns false when the comparison is full (three knives). */
    toggleCompare (id) {
      const i = this.compare.indexOf(id)
      if (i >= 0) { this.compare.splice(i, 1); return true }
      if (this.compare.length >= 3) return false
      this.compare.push(id); return true
    }
  },
  persist: ['favourites', 'compare']
})
